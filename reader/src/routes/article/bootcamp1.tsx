import Article  from "~/components/Article";
import ArticleTitle  from "~/components/ArticleTitle";
import Boxed  from "~/components/Boxed";
import { CentralDisplay, CentralDisplayItalic }  from "~/components/Delimiters";
import Image  from "~/components/Image";
import { MathBlock, Math }  from "~/components/Math";
import OuterP  from "~/components/OuterP";
import { Example, Pause, NoBreak, Section }  from "~/components/Wrappers";
import useShowMore from "~/hooks/useShowMore";

export default function __Bootcamp1__() {
  return (
    <Article
      prevPage=""
      nextPage="/"
      pageNecessaryMargin={160}
      maxElementWidth={850}
      id="_1_h.a.i_"
      path="/article/bootcamp1"
    >
      <ArticleTitle banner="Bootcamp 1:">
        The Pythagorean Theorem
      </ArticleTitle>
      <Section id="section-1">
        <OuterP>
          <b>
            Angles.
          </b>
          {" "}
          What angle do the two segments {" "}
          <NoBreak>
            <Math>
              $AB$
            </Math>
            ,
          </NoBreak>
          {" "} {" "}
          <Math>
            $AC$
          </Math>
          {" "}
          make with one another if {" "}
          <NoBreak>
            <Math>
              $B = A$
            </Math>
            ?
          </NoBreak>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/through_A.svg"
          intrinsicWidth={450}
          intrinsicHeight={180}
        />
        <Pause />
        <OuterP>
          We define the angle to be
          {" "}
          <NoBreak>
            <Math>
              $90^\circ$
            </Math>
            ,
          </NoBreak>
          {" "} the
          average of {" "}
          <Math>
            $70^\circ$
          </Math>
          {" "} and {" "}
          <NoBreak>
            <Math>
              $110^\circ$
            </Math>
            .
          </NoBreak>
          {" "} Of course,
          if the angle of approach had been {" "}
          <NoBreak>
            <Math>
              $65^\circ$
            </Math>
            ,
          </NoBreak>
          {" "}
          or anything else,
          the average would still be {" "}
          <NoBreak>
            <Math>
              $90^\circ$
            </Math>
            :
          </NoBreak>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/through_A_65deg.svg"
          intrinsicWidth={480}
          intrinsicHeight={200}
        />
        <Pause />
        <OuterP>
          As outrageous and/or childish as
          this definition may seem, this is {" "}
          <i>
            truly
          </i>
          {" "} how we define the
          angle; specifically: {" "}
          <i>
            the angle between a segment
            of length {" "}
            <Math>
              $0$
            </Math>
            {" "} and any other segment is defined
            to be {" "}
            <Math>
              $90^\circ$
            </Math>
          </i>
          .
          In particular, the angle between
          a segment of length {" "}
          <Math>
            $0$
          </Math>
          {" "} and itself is {" "}
          <NoBreak>
            <Math>
              $90^\circ$
            </Math>
            ,
          </NoBreak>
          {" "}
          by the above definition,
          which is just one of the mysteries of
          the universe that you'll have to get used to!
        </OuterP>
        <Pause />
        <OuterP>
          <i>
            Vocabulary.
          </i>
          {" "} Two segments are
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          orthogonal
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          or
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          perpendicular
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          or
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          at a right angle
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          if they meet at {" "}
          <NoBreak>
            <Math>
              $90^\circ$
            </Math>
            ,
          </NoBreak>
          {" "} in either the
          ordinary sense or the “segment zero sense” just
          described.
        </OuterP>
      </Section>
      <Rest />
    </Article>
  );
}

const Rest = () => {
  const visibleRestSections = useShowMore(20);
  return <>
    {visibleRestSections() > 0 && <>
      <Pause />
      <Section id="section-2">
        <OuterP>
          <b>
            Notation for line segments and distances.
          </b>
          {" "}
          If {" "}
          <NoBreak>
            <Math>
              $P$
            </Math>
            ,
          </NoBreak>
          {" "} {" "}
          <Math>
            $Q$
          </Math>
          {" "} are two points in {" "}
          <Math>
            $\rr^n$
          </Math>
          {" "} (= “in the
          plane or in space”),
          we write
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          PQ
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          for the line segment joining {" "}
          <Math>
            $P$
          </Math>
          {" "} to {" "}
          <NoBreak>
            <Math>
              $Q$
            </Math>
            ,
          </NoBreak>
          {" "} and
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \ov&#123;PQ&#125;
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          for the length of that line segment, which is
          also known as the {" "}
          <i>
            distance
          </i>
          {" "} from {" "}
          <Math>
            $P$
          </Math>
          {" "} to {" "}
          <NoBreak>
            <Math>
              $Q$
            </Math>
            !
          </NoBreak>
        </OuterP>
        <Pause />
        <OuterP>
          <i>
            Nota Bene.
          </i>
          {" "} Be it noted that
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          PQ
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          is {" "}
          <i>
            a set of points
          </i>
          : the set of all points that 
          lie directly between {" "}
          <Math>
            $P$
          </Math>
          {" "} and {" "}
          <NoBreak>
            <Math>
              $Q$
            </Math>
            !
          </NoBreak>
          {" "} (Possibly a 
          single point, if {" "}
          <NoBreak>
            <Math>
              $P = Q$
            </Math>
            .)
          </NoBreak>
          {" "} Whereas
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \ov&#123;PQ&#125;
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          is {" "}
          <i>
            a real number
          </i>
          . 
          These are qualitatively different!
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 1 && <>
      <Pause />
      <Section id="section-3">
        <OuterP>
          <b>
            Triangles.
          </b>
          {" "}
          A
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          triangle
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          is a triple
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          (A, B, C)
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          where {" "}
          <NoBreak>
            <Math>
              $A, B, C \in \rr^n$
            </Math>
            ,
          </NoBreak>
          {" "} i.e., where {" "}
          <NoBreak>
            <Math>
              $A$
            </Math>
            ,
          </NoBreak>
          {" "} {" "}
          <Math>
            $B$
          </Math>
          {" "} and
          {" "}
          <Math>
            $C$
          </Math>
          {" "} are points in the plane or in some other-dimensioned
          space. (Such as the line, which is {" "}
          <NoBreak>
            <Math>
              $\rr^1$
            </Math>
            ,
          </NoBreak>
          {" "} or {" "}
          <NoBreak>
            <Math>
              $3$
            </Math>
            -space,
          </NoBreak>
          {" "}
          which is {" "}
          <NoBreak>
            <Math>
              $\rr^3$
            </Math>
            .)
          </NoBreak>
          {" "} (Yes: {" "}
          <NoBreak>
            “
            <Math>
              $\rr^2$
            </Math>
            ”
          </NoBreak>
          {" "} is the plane!)
          We refer to {" "}
          <NoBreak>
            <Math>
              $A$
            </Math>
            ,
          </NoBreak>
          {" "} {" "}
          <NoBreak>
            <Math>
              $B$
            </Math>
            ,
          </NoBreak>
          {" "} {" "}
          <Math>
            $C$
          </Math>
          {" "} as the
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          vertices
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          of the triangle. (Or “corners” if you're in grade school.)
          From the vertices, we define three other triples:
          the {" "}
          <i>
            sides
          </i>
          , {" "}
          <i>
            side lengths
          </i>
          , and {" "}
          <i>
            angles
          </i>
          {" "} of the triangle:
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          (A, B, C)
          $$
        </MathBlock>
        <Pause />
        <MathBlock>
          $$
          (BC, AC, AB)
          $$
        </MathBlock>
        <Pause />
        <MathBlock>
          $$
          (\ov&#123;BC&#125;, \ov&#123;AC&#125;, \ov&#123;AB&#125;)
          $$
        </MathBlock>
        <Pause />
        <MathBlock>
          $$
          (\alpha, \beta, \gamma)
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          (We write ““opposite”” in quotes because the angle is
          opposite the side, not opposite the {" "}
          <i>
            length
          </i>
          {" "} of that side.)
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 2 && <>
      <Pause />
      <Section id="section-4">
        <OuterP>
          <b>
            Right triangles.
          </b>
          {" "}
          A {" "}
          <i>
            right triangle
          </i>
          {" "} is a triangle having
          a right angle. Here are three right triangles,
          having respectively {" "}
          <NoBreak>
            <Math>
              $1$
            </Math>
            ,
          </NoBreak>
          {" "} {" "}
          <Math>
            $2$
          </Math>
          {" "} and {" "}
          <Math>
            $3$
          </Math>
          {" "} right
          angles:
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/one_two_three.svg"
          intrinsicWidth={490}
          intrinsicHeight={150}
        />
        <Pause />
        <OuterP>
          The third triangle is special: its
          angles sum to {" "}
          <NoBreak>
            <Math>
              $270^\circ$
            </Math>
            .
          </NoBreak>
          {" "} (It is the only
          triangle with this property.)
        </OuterP>
        <OuterP class="indent-10">
          For our purposes, a right triangle is {" "}
          <i>
            generic
          </i>
          {" "}
          if its vertices are distinct, like the triangle
          on the left.
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 3 && <>
      <Pause />
      <Section id="section-5">
        <OuterP>
          <b>
            “Hypotenuse” and “legs”.
          </b>
          {" "}
          Picking a right angle of a right triangle,
          the two sides flanking it are {" "}
          <i>
            legs
          </i>
          , the side
          opposite is a {" "}
          <i>
            hypotenuse
          </i>
          :
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/pick_an_angle_v2.svg"
          intrinsicWidth={490}
          intrinsicHeight={149}
        />
        <Pause />
        <OuterP>
          (Here {" "}
          <NoBreak>
            <Math>
              $a$
            </Math>
            ,
          </NoBreak>
          {" "} {" "}
          <NoBreak>
            <Math>
              $b$
            </Math>
            ,
          </NoBreak>
          {" "} {" "}
          <Math>
            $c$
          </Math>
          {" "} are lengths standing in for
          the sides. You have to imagine that the triangles
          in the middle, right, are obtained by flattening
          the triangle on the left.)
        </OuterP>
        <OuterP class="indent-10">
          For a generic right triangle there is no choice:
          the hypotenuse is the longest side, the legs are
          the two other sides.
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 4 && <>
      <Pause />
      <Section id="section-6">
        <OuterP>
          <b>
            The Pythagorean Theorem.
          </b>
          {" "}
          Take a generic right triangle with
          side lengths {" "}
          <NoBreak>
            <Math>
              $a$
            </Math>
            ,
          </NoBreak>
          {" "} {" "}
          <Math>
            $b$
          </Math>
          {" "} and {" "}
          <NoBreak>
            <Math>
              $c$
            </Math>
            ,
          </NoBreak>
          {" "}
          {" "}
          <Math>
            $c$
          </Math>
          {" "} being the hypotenuse:
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/a_and_b_should_determine_c_v2.svg"
          intrinsicWidth={400}
          intrinsicHeight={115}
        />
        <Pause />
        <OuterP>
          Obviously, at the back of our minds, we
          sense that {" "}
          <Math>
            $c$
          </Math>
          {" "} is uniquely determined (no
          choice!) 
          {" "}
          <Math>
            $a$
          </Math>
          {" "} and {" "}
          <NoBreak>
            <Math>
              $b$
            </Math>
            .
          </NoBreak>
          {" "}
          But what is the formula? (Or is there any
          “nice” formula at all? Maybe there isn't.)
        </OuterP>
        <OuterP class="indent-10">
          The key insight is contained in this diagram:
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/four_copies_v2.svg"
          intrinsicWidth={250}
          intrinsicHeight={220}
        />
        <Pause />
        <OuterP>
          The reason this diagram is a key insight is
          that {" "}
          <NoBreak>
            <Math>
              $c^2$
            </Math>
            ,
          </NoBreak>
          {" "} the area of this square...
        </OuterP>
        <Pause />
        <OuterP>
          ...is determined by these two other areas,
          given here...
        </OuterP>
        <Pause />
        <OuterP>
          ...that are {" "}
          <NoBreak>
            “
            <Math>
              $a$
            </Math>
            ,
          </NoBreak>
          {" "} {" "}
          <NoBreak>
            <Math>
              $b$
            </Math>
            -stuff”:
          </NoBreak>
          {" "} the area of the  
          full square on the left, call it {" "}
          <NoBreak>
            <Math>
              $\A_1$
            </Math>
            ,
          </NoBreak>
          {" "} is {" "}
          <NoBreak>
            <Math>
              $(a+b)^2$
            </Math>
            ...
          </NoBreak>
        </OuterP>
        <Pause />
        <OuterP>
          ...while the area of the four triangles on
          the right, that we may collectively call {" "}
          <NoBreak>
            <Math>
              $\A_2$
            </Math>
            ,
          </NoBreak>
          {" "}
          is {" "}
          <NoBreak>
            <Math>
              $4\cdot&#123;1\over 2&#125;ab$
            </Math>
            ...
          </NoBreak>
        </OuterP>
        <Pause />
        <OuterP>
          ...so altogether,
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          c^2 = \A_1 - \A_2 = (a+b)^2 - 4\cdot&#123;1\over 2&#125;ab
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          or
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          c = \sqrt&#123;(a+b)^2 - 4\cdot&#123;1\over 2&#125;ab&#125;
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          by taking a square root! Though, in reality,
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          - 4\cdot&#123;1\over 2&#125;ab = -2ab
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          and
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          (a+b)^2 = a^2 + b^2 + 2ab
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          leading to the amazingly simple...
        </OuterP>
        <Boxed>
          <MathBlock>
            $$
            c = \sqrt&#123;a^2 + b^2&#125;
            $$
          </MathBlock>
        </Boxed>
        <OuterP>
          ...or..
        </OuterP>
        <Boxed>
          <MathBlock>
            $$
            \,\,c^2 = a^2 + b^2\,\,\up&#123;1.1&#125;\dn&#123;0.3&#125;
            $$
          </MathBlock>
        </Boxed>
        <OuterP>
          ...after squaring again!!! The latter equation
          is known as the {" "}
          <i>
            Pythagorean theorem
          </i>
          .
        </OuterP>
        <Pause />
        <OuterP>
          <i>
            Note on dimensions.
          </i>
          {" "}
          Note that in
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \te&#123;“&#125;c^2 = a^2 + b^2\te&#123;”&#125;
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          we equate a length squared with a sum of lengths
          squared—apples to apples, as should be—whereas in
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \te&#123;“&#125;c = \sqrt&#123;a^2 + b^2&#125;\te&#123;”&#125;
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          we equate a length to a square root of sums of
          lengths squared, which is also “apples to apples”.
          (The square root of an apple squared is an apple.)
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 5 && <>
      <Pause />
      <Section id="section-7">
        <OuterP>
          <b>
            The Pythagorean Theorem.
          </b>
          {" "}
          Given the lengths {" "}
          <NoBreak>
            <Math>
              $a$
            </Math>
            ,
          </NoBreak>
          {" "} {" "}
          <Math>
            $b$
          </Math>
          {" "} of the legs,
          what is the length {" "}
          <Math>
            $c$
          </Math>
          {" "} of the hypotenuse?
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/four_copies_v2.svg"
          intrinsicWidth={250}
          intrinsicHeight={220}
        />
        <Pause />
        <OuterP>
          (We've drawn the triangle four times, for
          reasons that will become apparent.)
        </OuterP>
        <OuterP class="indent-10">
          How big is the square in the middle?
        </OuterP>
        <OuterP class="indent-10">
          Well,
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          c^2
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          big. How big is the square in the middle
          in terms of {" "}
          <Math>
            $a$
          </Math>
          {" "} and {" "}
          <NoBreak>
            <Math>
              $b$
            </Math>
            ?
          </NoBreak>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/whats_left.svg"
          intrinsicWidth={434}
          intrinsicHeight={195}
        />
        <Pause />
        <MathBlock>
          $$
          (a+b)^2 - 4\cdot &#123;ab\over 2&#125;
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          big!! But this is
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          a^2 + 2ab + b^2 - 2ab
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          or, in other words,
        </OuterP>
        <Boxed>
          <MathBlock>
            $$
            c^2 = a^2 + b^2.
            $$
          </MathBlock>
        </Boxed>
        <OuterP>
          (The {" "}
          <i>
            Pythagorean Theorem
          </i>
          .)
        </OuterP>
        <OuterP class="indent-10">
          Oh, why is the square in the middle a square?
          At any one of its corners we've used up the
          two other angles of our right triangle, out
          of {" "}
          <NoBreak>
            <Math>
              $180^\circ$
            </Math>
            .
          </NoBreak>
          {" "} This leaves a right angle.
        </OuterP>
        <Pause />
        <Example>
          <OuterP>
            <b>
              Example 1.
            </b>
            {" "}
            For {" "}
            <Math>
              $a=b=1$
            </Math>
            {" "} we find {" "}
            <NoBreak>
              <Math>
                $c^2=2$
              </Math>
              ,
            </NoBreak>
            {" "} i.e.,
            {" "}
            <NoBreak>
              <Math>
                $c=\sqrt&#123;2&#125;$
              </Math>
              .
            </NoBreak>
            {" "} (The hypotenuse is the
            longest side. Or tied for longest, see
            imminently.)
          </OuterP>
        </Example>
        <Pause />
        <Example>
          <OuterP>
            <b>
              Example 2.
            </b>
            {" "}
            For {" "}
            <Math>
              $a=0$
            </Math>
            {" "} the picture with the four
            triangles is a bit hard to draw. However
            {" "}
            <NoBreak>
              <Math>
                $c=b$
              </Math>
              ,
            </NoBreak>
            {" "} and
          </OuterP>
          <Pause />
          <MathBlock>
            $$
            b^2 = 0^2 + b^2
            $$
          </MathBlock>
          <Pause />
          <OuterP>
            is correct. (Including for {" "}
            <NoBreak>
              <Math>
                $b=0$
              </Math>
              .)
            </NoBreak>
            {" "} This
            also finishes the proof.
          </OuterP>
        </Example>
      </Section>
    </>}
    {visibleRestSections() > 6 && <>
      <Pause />
      <Section id="section-8">
        <OuterP>
          <b>
            The converse.
          </b>
          {" "}
          For an arbitrary triangle, call two of the
          sides {" "}
          <Math>
            $a$
          </Math>
          {" "} and {" "}
          <NoBreak>
            <Math>
              $b$
            </Math>
            ,
          </NoBreak>
          {" "} the angle in between them
          {" "}
          <NoBreak>
            <Math>
              $\theta$
            </Math>
            ,
          </NoBreak>
          {" "} and the remaining side {" "}
          <NoBreak>
            <Math>
              $c$
            </Math>
            .
          </NoBreak>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/hinge.svg"
          intrinsicWidth={482}
          intrinsicHeight={145}
        />
        <Pause />
        <OuterP>
          Keep {" "}
          <NoBreak>
            <Math>
              $a$
            </Math>
            ,
          </NoBreak>
          {" "} {" "}
          <Math>
            $b$
          </Math>
          {" "} fixed, open up the angle
          {" "}
          <NoBreak>
            <Math>
              $\theta$
            </Math>
            .
          </NoBreak>
          {" "} What happens to {" "}
          <NoBreak>
            <Math>
              $c$
            </Math>
            ?
          </NoBreak>
        </OuterP>
        <OuterP class="indent-10">
          (It gets longer.)
        </OuterP>
        <OuterP class="indent-10">
          In particular, there's only one occasion
          on which {" "}
          <Math>
            $c^2$
          </Math>
          {" "} can equal {" "}
          <NoBreak>
            <Math>
              $a^2+b^2$
            </Math>
            ,
          </NoBreak>
          {" "} and
          we know of one such occasion, namely
          {" "}
          <NoBreak>
            <Math>
              $\theta=90^\circ$
            </Math>
            .
          </NoBreak>
          {" "} Thus
        </OuterP>
        <Pause />
        <CentralDisplay>
          if {" "}
          <Math>
            $c^2=a^2+b^2$
          </Math>
          {" "} then {" "}
          <Math>
            $\theta=90^\circ$
          </Math>
        </CentralDisplay>
        <Pause />
        <OuterP>
          which is the {" "}
          <i>
            converse
          </i>
          {" "} of the Pythagorean
          Theorem. Actually we've just obtained the
          entire
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          Tripartite Classification™
        </CentralDisplayItalic>
        <Boxed>
          <MathBlock>
            $$
            \begin&#123;aligned&#125;
            c^2 &amp;&lt; a^2+b^2 &amp;&amp;\iff \theta &lt; 90^\circ \\
            c^2 &amp;= a^2+b^2 &amp;&amp;\iff \theta = 90^\circ \\
            c^2 &amp;&gt; a^2+b^2 &amp;&amp;\iff \theta &gt; 90^\circ.
            \end&#123;aligned&#125;
            $$
          </MathBlock>
        </Boxed>
        <OuterP>
          <NoBreak>
            (“
            <Math>
              $\iff$
            </Math>
            ”
          </NoBreak>
          {" "} means “if and only if”.)
        </OuterP>
        <OuterP class="indent-10">
          If {" "}
          <Math>
            $a$
          </Math>
          {" "} or {" "}
          <Math>
            $b$
          </Math>
          {" "} is {" "}
          <Math>
            $0$
          </Math>
          {" "} you can't open up
          the angle. In this case you're stuck on
          line {" "}
          <NoBreak>
            <Math>
              $2$
            </Math>
            ,
          </NoBreak>
          {" "} on both sides of the {" "}
          <NoBreak>
            “
            <Math>
              $\iff$
            </Math>
            ”.
          </NoBreak>
        </OuterP>
        <Pause />
        <Example>
          <OuterP>
            <b>
              Example 3.
            </b>
            {" "}
            A triangle in the plane has sides {" "}
            <NoBreak>
              <Math>
                $3$
              </Math>
              ,
            </NoBreak>
            {" "}
            {" "}
            <NoBreak>
              <Math>
                $4$
              </Math>
              ,
            </NoBreak>
            {" "} {" "}
            <NoBreak>
              <Math>
                $5$
              </Math>
              .
            </NoBreak>
            {" "} Is it a right triangle?
          </OuterP>
          <Pause />
          <MathBlock>
            $$
            5^2=3^2+4^2
            $$
          </MathBlock>
          <Pause />
          <OuterP>
            (Yes.)
          </OuterP>
        </Example>
        <Pause />
        <Example>
          <OuterP>
            <b>
              Example 4.
            </b>
            {" "}
            Same question for the red triangle
            in {" "}
            <NoBreak>
              <Math>
                $3$
              </Math>
              -dimensional
            </NoBreak>
            {" "} space:
          </OuterP>
          <Pause />
          <Image
            src="/tmp-images/three_faces.svg"
            intrinsicWidth={288}
            intrinsicHeight={243}
          />
          <Pause />
          <OuterP>
            (This is a cube of side {" "}
            <NoBreak>
              <Math>
                $1$
              </Math>
              .)
            </NoBreak>
          </OuterP>
          <OuterP class="indent-10">
            Well, each side of the triangle is
            the diagonal of a square of side {" "}
            <NoBreak>
              <Math>
                $1$
              </Math>
              ,
            </NoBreak>
            {" "}
            so each has length {" "}
            <NoBreak>
              <Math>
                $\sqrt&#123;2&#125;$
              </Math>
              .
            </NoBreak>
            {" "} Thus
          </OuterP>
          <Pause />
          <MathBlock>
            $$
            c^2=2&lt;2+2=a^2+b^2
            $$
          </MathBlock>
          <Pause />
          <OuterP>
            whichever side we call {" "}
            <NoBreak>
              <Math>
                $c$
              </Math>
              .
            </NoBreak>
            {" "} All three
            angles are {" "}
            <NoBreak>
              <Math>
                $&lt;90^\circ$
              </Math>
              .
            </NoBreak>
          </OuterP>
          <OuterP class="indent-10">
            (Or, having noticed that the three
            sides are equal, we could have divided
            {" "}
            <Math>
              $180^\circ$
            </Math>
            {" "} by {" "}
            <NoBreak>
              <Math>
                $3$
              </Math>
              .)
            </NoBreak>
          </OuterP>
        </Example>
      </Section>
    </>}
    {visibleRestSections() > 7 && <>
      <Pause />
      <Section id="section-9">
        <OuterP>
          <b>
            The distance formula in the plane.
          </b>
          {" "}
          What is the distance {" "}
          <Math>
            $\overline&#123;PQ&#125;$
          </Math>
          {" "} from
          {" "}
          <Math>
            $P=(x_1,y_1)$
          </Math>
          {" "} to {" "}
          <NoBreak>
            <Math>
              $Q=(x_2,y_2)$
            </Math>
            ?
          </NoBreak>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/two_coordinates.svg"
          intrinsicWidth={373}
          intrinsicHeight={223}
        />
        <Pause />
        <OuterP>
          The horizontal leg, for example, has length
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          x_2-x_1
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          ...oops, in our picture this is negative.
          Well, the {" "}
          <i>
            square
          </i>
          {" "} of its length is
          {" "}
          <NoBreak>
            <Math>
              $(x_2-x_1)^2$
            </Math>
            ,
          </NoBreak>
          {" "} in anybody's picture.
          Similarly for the vertical leg. So
        </OuterP>
        <Boxed>
          <MathBlock>
            $$
            \overline&#123;PQ&#125;=\sqrt&#123;(x_2-x_1)^2+(y_2-y_1)^2&#125;.
            $$
          </MathBlock>
        </Boxed>
        <OuterP>
          (And if {" "}
          <NoBreak>
            <Math>
              $x_1=x_2$
            </Math>
            ?
          </NoBreak>
          {" "} We've gone to some
          lengths to make sure we still have a
          right triangle.)
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 8 && <>
      <Pause />
      <Section id="section-10">
        <OuterP>
          <b>
            The distance formula in {" "}
            <Math>
              $3$
            </Math>
            {" "} dimensions.
          </b>
          {" "}
          To get from {" "}
          <Math>
            $P=(x_1,y_1,z_1)$
          </Math>
          {" "} to
          {" "}
          <NoBreak>
            <Math>
              $Q=(x_2,y_2,z_2)$
            </Math>
            ,
          </NoBreak>
          {" "} go first to
          {" "}
          <NoBreak>
            <Math>
              $R=(x_2,y_2,z_1)$
            </Math>
            ,
          </NoBreak>
          {" "} then take the elevator:
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/elevator.svg"
          intrinsicWidth={393}
          intrinsicHeight={249}
        />
        <Pause />
        <OuterP>
          By Pythagoras,
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \overline&#123;PQ&#125;^2 = \overline&#123;PR&#125;^2+(z_2-z_1)^2.
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          But {" "}
          <Math>
            $\overline&#123;PR&#125;^2$
          </Math>
          {" "} is precisely the thing
          we just took the square root of in the
          preceding section!! So
        </OuterP>
        <Boxed>
          <MathBlock>
            $$
            \overline&#123;PQ&#125;=\sqrt&#123;(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2&#125;.
            $$
          </MathBlock>
        </Boxed>
      </Section>
    </>}
    {visibleRestSections() > 9 && <>
      <Pause />
      <Section id="section-11">
        <OuterP>
          <b>
            The distance formula in {" "}
            <Math>
              $n$
            </Math>
            {" "} dimensions.
          </b>
          {" "}
          We're running out of letters. Let
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          P=(x_1,\ldots,x_n),\qquad Q=(y_1,\ldots,y_n)
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          be two points in {" "}
          <Math>
            $\rr^n$
          </Math>
          {" "} (i.e., two lists of
          {" "}
          <Math>
            $n$
          </Math>
          {" "} real numbers apiece). Then
        </OuterP>
        <Boxed>
          <MathBlock>
            $$
            \overline&#123;PQ&#125;=\sqrt&#123;(x_1-y_1)^2+\ldots+(x_n-y_n)^2&#125;
            $$
          </MathBlock>
        </Boxed>
        <OuterP>
          or, in the so-called {" "}
          <i>
            sigma notation
          </i>
          ,
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \overline&#123;PQ&#125;=\sqrt&#123;\sum_&#123;i=1&#125;^n (x_i-y_i)^2&#125;.
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          The big Greek {" "}
          <NoBreak>
            “
            <Math>
              $\Sigma$
            </Math>
            ”
          </NoBreak>
          {" "} says to add up
          what's to its right, once for {" "}
          <NoBreak>
            <Math>
              $i=1$
            </Math>
            ,
          </NoBreak>
          {" "} once
          for {" "}
          <NoBreak>
            <Math>
              $i=2$
            </Math>
            ,
          </NoBreak>
          {" "} ... up to and including {" "}
          <NoBreak>
            <Math>
              $i=n$
            </Math>
            .
          </NoBreak>
        </OuterP>
        <OuterP class="indent-10">
          For {" "}
          <Math>
            $4$
          </Math>
          {" "} and higher dimensions we tear up
          the pictures and rely directly on coordinates.
          What were previously
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          deductions
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          become
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          definitions
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          in this new setting. (Anyway our deductions
          were somewhat squishy. E.g., who said we
          could pick up a triangle and turn it around
          without changing any of its lengths?)
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 10 && <>
      <Pause />
      <Section id="section-12">
        <OuterP>
          <b>
            The distance formula in {" "}
            <Math>
              $1$
            </Math>
            {" "} dimension.
          </b>
          {" "}
          Just checking:
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \sqrt&#123;(x_1-y_1)^2&#125;=|x_1-y_1|.
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          (Checks.)
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 11 && <>
      <Pause />
      <Section id="section-13">
        <OuterP>
          <b>
            Circle equations.
          </b>
          {" "}
          What does
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          (x-16)^2+(y-4)^2=121
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          mean, in human terms?
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/one_twenty_one.svg"
          intrinsicWidth={325}
          intrinsicHeight={245}
        />
        <Pause />
        <OuterP>
          It means that {" "}
          <Math>
            $(x,y)$
          </Math>
          {" "} is at distance {" "}
          <Math>
            $11$
          </Math>
          {" "}
          from {" "}
          <NoBreak>
            <Math>
              $(16,4)$
            </Math>
            .
          </NoBreak>
          {" "} I.e., it's the equation of
          a circle of center {" "}
          <Math>
            $(16,4)$
          </Math>
          {" "} and radius {" "}
          <NoBreak>
            <Math>
              $11$
            </Math>
            .
          </NoBreak>
        </OuterP>
        <OuterP class="indent-10">
          Generally the equation of the circle of
          center {" "}
          <Math>
            $(a,b)$
          </Math>
          {" "} and radius {" "}
          <Math>
            $r$
          </Math>
          {" "} is
        </OuterP>
        <Boxed>
          <MathBlock>
            $$
            (x-a)^2+(y-b)^2=r^2.
            $$
          </MathBlock>
        </Boxed>
        <OuterP>
          <NoBreak>
            (
            <Math>
              $r\geq 0$
            </Math>
            .
          </NoBreak>
          {" "} Our circles can be quite small.)
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 12 && <>
      <Pause />
      <Section id="section-14">
        <OuterP>
          <b>
            The unit circle.
          </b>
          {" "}
          For the circle of radius {" "}
          <Math>
            $1$
          </Math>
          {" "} centered at
          {" "}
          <NoBreak>
            <Math>
              $(0,0)$
            </Math>
            ,
          </NoBreak>
          {" "} a.k.a. the {" "}
          <i>
            unit circle
          </i>
          , this gives
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          x^2+y^2=1.
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          Solving for {" "}
          <NoBreak>
            <Math>
              $y$
            </Math>
            ,
          </NoBreak>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          y=\pm\sqrt&#123;1-x^2&#125;.
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          The {" "}
          <NoBreak>
            “
            <Math>
              $+$
            </Math>
            ”
          </NoBreak>
          {" "} is the top half of the circle,
          the {" "}
          <NoBreak>
            “
            <Math>
              $-$
            </Math>
            ”
          </NoBreak>
          {" "} is the bottom half:
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/top_bottom.svg"
          intrinsicWidth={430}
          intrinsicHeight={234}
        />
        <Pause />
        <OuterP>
          (For {" "}
          <NoBreak>
            <Math>
              $-1\leq x\leq 1$
            </Math>
            .
          </NoBreak>
          {" "} Both parties claim
          the two endpoints.)
        </OuterP>
        <OuterP class="indent-10">
          Solving for {" "}
          <NoBreak>
            <Math>
              $x$
            </Math>
            ,
          </NoBreak>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          x=\pm\sqrt&#123;1-y^2&#125;
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          gives us the other two halves of the circle:
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/right_left.svg"
          intrinsicWidth={430}
          intrinsicHeight={234}
        />
        <Pause />
        <OuterP>
          <NoBreak>
            (
            <Math>
              $-1\leq y\leq 1$
            </Math>
            .)
          </NoBreak>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 13 && <>
      <Pause />
      <Section id="section-15">
        <OuterP>
          <b>
            Vectors.
          </b>
          {" "}
          A {" "}
          <i>
            vector
          </i>
          {" "} is a point. E.g., the vector
          {" "}
          <Math>
            $(1,3)$
          </Math>
          {" "} is the point {" "}
          <NoBreak>
            <Math>
              $(1,3)$
            </Math>
            .
          </NoBreak>
        </OuterP>
        <OuterP class="indent-10">
          However we draw it as follows:
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/point_arrow.svg"
          intrinsicWidth={228}
          intrinsicHeight={201}
        />
        <Pause />
        <OuterP>
          ...or as follows:
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/three_arrows.svg"
          intrinsicWidth={383}
          intrinsicHeight={239}
        />
        <Pause />
        <OuterP>
          (All three arrows are the vector {" "}
          <NoBreak>
            <Math>
              $(1,3)$
            </Math>
            .
          </NoBreak>
          {" "}
          The vector has no opinion of where you
          start. You go {" "}
          <Math>
            $1$
          </Math>
          {" "} to the right, {" "}
          <Math>
            $3$
          </Math>
          {" "} up.)
        </OuterP>
        <OuterP class="indent-10">
          To advertise that a point {" "}
          <Math>
            $x$
          </Math>
          {" "} is being
          thought of as a vector we sometimes put
          a little arrow on top of it, as in {" "}
          <NoBreak>
            <Math>
              $\vec&#123;x&#125;$
            </Math>
            .
          </NoBreak>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 14 && <>
      <Pause />
      <Section id="section-16">
        <OuterP>
          <b>
            Length of a vector.
          </b>
          {" "}
          The length of {" "}
          <Math>
            $(1,3)$
          </Math>
          {" "} is
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \sqrt&#123;1^2+3^2&#125;=\sqrt&#123;10&#125;
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          because this is the length of the arrow.
          (Any one of the three.)
        </OuterP>
        <OuterP class="indent-10">
          The length of a vector {" "}
          <Math>
            $\vec&#123;x&#125;$
          </Math>
          {" "} is also
          known as its {" "}
          <i>
            norm
          </i>
          , written {" "}
          <NoBreak>
            <Math>
              $\Vert\vec&#123;x&#125;\Vert$
            </Math>
            .
          </NoBreak>
          {" "}
          Thus for {" "}
          <NoBreak>
            <Math>
              $\vec&#123;x&#125;=(x_1,\ldots,x_n)$
            </Math>
            ,
          </NoBreak>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \Vert\vec&#123;x&#125;\Vert=\sqrt&#123;x_1^2+\ldots+x_n^2&#125;
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          by the distance formula, the other point
          being {" "}
          <NoBreak>
            <Math>
              $(0,\ldots,0)$
            </Math>
            .
          </NoBreak>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 15 && <>
      <Pause />
      <Section id="section-17">
        <OuterP>
          <b>
            Subtracting vectors.
          </b>
          {" "}
          Subtract coordinate by coordinate:
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          (1,3)-(4,1)=(-3,2).
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          Where is {" "}
          <Math>
            $(-3,2)$
          </Math>
          {" "} in this picture?
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/where.svg"
          intrinsicWidth={306}
          intrinsicHeight={211}
        />
        <Pause />
        <OuterP>
          Here:
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/there.svg"
          intrinsicWidth={306}
          intrinsicHeight={211}
        />
        <Pause />
        <OuterP>
          To get from {" "}
          <Math>
            $(4,1)$
          </Math>
          {" "} to {" "}
          <Math>
            $(1,3)$
          </Math>
          {" "} you go
          {" "}
          <Math>
            $3$
          </Math>
          {" "} to the left, {" "}
          <Math>
            $2$
          </Math>
          {" "} up. Generally,
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \vec&#123;x&#125;-\vec&#123;y&#125;=(x_1-y_1,\ldots,x_n-y_n)
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          is the arrow going from the tip of
          {" "}
          <Math>
            $\vec&#123;y&#125;$
          </Math>
          {" "} to the tip of {" "}
          <NoBreak>
            <Math>
              $\vec&#123;x&#125;$
            </Math>
            .
          </NoBreak>
          {" "}
          (Start the two arrows at the same point.)
          (Also, please note the order, which I
          personally have to check each time.)
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 16 && <>
      <Pause />
      <Section id="section-18">
        <OuterP>
          <b>
            The distance formula.
          </b>
          {" "}
          The distance from {" "}
          <Math>
            $\vec&#123;x&#125;$
          </Math>
          {" "} to {" "}
          <Math>
            $\vec&#123;y&#125;$
          </Math>
          {" "} is
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \Vert\vec&#123;x&#125;-\vec&#123;y&#125;\Vert
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          i.e., the norm of the difference. This is
          the entire distance formula.
        </OuterP>
        <OuterP class="indent-10">
          (The distance from {" "}
          <Math>
            $(1,3)$
          </Math>
          {" "} to {" "}
          <NoBreak>
            <Math>
              $(4,1)$
            </Math>
            ,
          </NoBreak>
          {" "} for
          example, is the norm of {" "}
          <NoBreak>
            <Math>
              $(-3,2)$
            </Math>
            ,
          </NoBreak>
          {" "} i.e.,
          {" "}
          <NoBreak>
            <Math>
              $\sqrt&#123;13&#125;$
            </Math>
            .)
          </NoBreak>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 17 && <>
      <Pause />
      <Section id="section-19">
        <OuterP>
          <b>
            The Kalicki form.
          </b>
          {" "}
          What happens if we square the distance
          formula and multiply everything out?
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \begin&#123;aligned&#125;
          \Vert\vec&#123;x&#125;-\vec&#123;y&#125;\Vert^2
          &amp;=(x_1-y_1)^2+\ldots+(x_n-y_n)^2\\
          &amp;=x_1^2+\ldots+x_n^2\\
          &amp;\quad +y_1^2+\ldots+y_n^2\\
          &amp;\quad -2(x_1y_1+\ldots+x_ny_n).
          \end&#123;aligned&#125;
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          In other words,
        </OuterP>
        <Boxed>
          <MathBlock>
            $$
            \Vert\vec&#123;x&#125;-\vec&#123;y&#125;\Vert^2
            =\Vert\vec&#123;x&#125;\Vert^2+\Vert\vec&#123;y&#125;\Vert^2
            -2\sum_&#123;i=1&#125;^n x_i y_i.
            $$
          </MathBlock>
        </Boxed>
        <OuterP>
          We'll refer to this as the {" "}
          <i>
            Kalicki form
          </i>
          {" "}
          of the distance squared formula. (The name
          is an invention of ours.)
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 18 && <>
      <Pause />
      <Section id="section-20">
        <OuterP>
          <b>
            Are these two vectors orthogonal?
          </b>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \vec&#123;x&#125;=(5,5,4),\qquad \vec&#123;y&#125;=(5,-4,-1).
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          Well, there's a triangle here:
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/tip_to_tip.svg"
          intrinsicWidth={239}
          intrinsicHeight={170}
        />
        <Pause />
        <OuterP>
          Call the angle between the vectors {" "}
          <NoBreak>
            <Math>
              $\theta$
            </Math>
            .
          </NoBreak>
          {" "}
          By the Tripartite Classification™ we need
          to compare
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \Vert\vec&#123;x&#125;-\vec&#123;y&#125;\Vert^2
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          with
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \Vert\vec&#123;x&#125;\Vert^2+\Vert\vec&#123;y&#125;\Vert^2.
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          But the Kalicki form tells us EXACTLY how
          much the first falls short of the second!!
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          2(x_1y_1+\ldots+x_ny_n).
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          (The amount by which it falls short can
          be negative.) So we need only inquire as
          to the sign of
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          x_1y_1+\ldots+x_ny_n.
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          If positive, {" "}
          <NoBreak>
            <Math>
              $\theta&lt;90^\circ$
            </Math>
            .
          </NoBreak>
          {" "} If
          negative, {" "}
          <NoBreak>
            <Math>
              $\theta&gt;90^\circ$
            </Math>
            .
          </NoBreak>
          {" "} If zero,
          {" "}
          <NoBreak>
            <Math>
              $\theta=90^\circ$
            </Math>
            .
          </NoBreak>
        </OuterP>
        <OuterP class="indent-10">
          (In higher dimensions we can lay out the
          three lengths in the plane and use the
          angle in that triangle as our definition
          of {" "}
          <NoBreak>
            <Math>
              $\theta$
            </Math>
            .
          </NoBreak>
          {" "} That the three lengths always
          fit together is a fact we're skipping.)
        </OuterP>
        <OuterP class="indent-10">
          In our example,
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          5\cdot 5+5\cdot(-4)+4\cdot(-1)=1.
          $$
        </MathBlock>
        <Pause />
        <OuterP>
          (No.) (We're on the {" "}
          <Math>
            $&lt;90^\circ$
          </Math>
          {" "} side,
          by a hair.)
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 19 && <>
      <Pause />
      <Section id="section-21">
        <OuterP>
          <b>
            The dot product.
          </b>
          {" "}
          The quantity
        </OuterP>
        <Boxed>
          <MathBlock>
            $$
            \vec&#123;x&#125;\cdot\vec&#123;y&#125;=x_1y_1+\ldots+x_ny_n
            $$
          </MathBlock>
        </Boxed>
        <OuterP>
          is called the {" "}
          <i>
            dot product
          </i>
          {" "} of {" "}
          <Math>
            $\vec&#123;x&#125;$
          </Math>
          {" "}
          and {" "}
          <NoBreak>
            <Math>
              $\vec&#123;y&#125;$
            </Math>
            .
          </NoBreak>
          {" "} Thus, verbally, the Kalicki
          form is
        </OuterP>
        <Pause />
        <CentralDisplay>
          norm squared of the first vector
          <br />
          plus norm squared of the second vector
          <br />
          minus twice the dot product
        </CentralDisplay>
        <Pause />
        <OuterP>
          for the square of the distance between
          the two vectors.
        </OuterP>
        <OuterP class="indent-10">
          Also, the angle between two vectors is
          less than, equal to, or greater than
          {" "}
          <Math>
            $90^\circ$
          </Math>
          {" "} according as their dot product
          is positive, zero, or negative, respectively.
        </OuterP>
        <Pause />
        <Example>
          <OuterP>
            <b>
              Example 5.
            </b>
            {" "}
            The dot product of the zero vector
            {" "}
            <Math>
              $(0,\ldots,0)$
            </Math>
            {" "} with ANY vector is {" "}
            <NoBreak>
              <Math>
                $0$
              </Math>
              .
            </NoBreak>
            {" "}
            So the zero vector is orthogonal to
            every vector. Including itself.
          </OuterP>
          <OuterP class="indent-10">
            (See first paragraph of bootcamp.)
          </OuterP>
        </Example>
      </Section>
    </>}
  </>;
};