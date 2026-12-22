import gleam/bit_array
import gleam/crypto
import gleam/result
import simplifile

@external(erlang, "editor_environment", "image_cache_directory")
fn configured_directory() -> String

pub fn directory() -> String {
  case configured_directory() {
    "" -> "build/image-cache"
    value -> value
  }
}

pub fn digest(bytes: BitArray) -> String {
  bytes |> crypto.hash(crypto.Sha256, _) |> bit_array.base64_url_encode(False)
}

pub fn file_digest(file: String) -> Result(String, simplifile.FileError) {
  simplifile.read_bits(file) |> result.map(digest)
}

// Identical source bytes share the same processed image across paths and builds.
pub fn key(
  source: String,
  method: String,
) -> Result(String, simplifile.FileError) {
  use source_hash <- result.try(file_digest(source))
  Ok(digest(bit_array.from_string(method <> "\n" <> source_hash)))
}

pub fn valid(file: String, expected: String) -> Bool {
  expected != "" && file_digest(file) == Ok(expected)
}

pub fn restore(
  directory: String,
  key: String,
  target: String,
) -> Result(Bool, simplifile.FileError) {
  let cached = directory <> "/" <> key
  case simplifile.read(cached <> ".sha256") {
    Ok(expected) ->
      case valid(cached, expected) {
        True ->
          simplifile.copy_file(cached, target) |> result.map(fn(_) { True })
        False -> Ok(False)
      }
    Error(_) -> Ok(False)
  }
}

pub fn save(
  directory: String,
  key: String,
  source: String,
) -> Result(Nil, simplifile.FileError) {
  use _ <- result.try(simplifile.create_directory_all(directory))
  use hash <- result.try(file_digest(source))
  let target = directory <> "/" <> key
  use _ <- result.try(simplifile.copy_file(source, target))
  // Written last; interrupted or corrupt entries are cache misses.
  simplifile.write(target <> ".sha256", hash)
}
