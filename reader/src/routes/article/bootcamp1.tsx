import Article  from "~/components/Article";
import ArticleTitle  from "~/components/ArticleTitle";
import Boxed  from "~/components/Boxed";
import { CentralDisplay, CentralDisplayItalic }  from "~/components/Delimiters";
import Image  from "~/components/Image";
import { MathBlock, Math }  from "~/components/Math";
import MathJaxSvgExportTooltip  from "~/components/MathJaxSvgExportTooltip";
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
        <span class="t-3003-c">
          The Pythagorean Theorem
          <span class="t-3003">
            ./content/bt3/__parent.wly:2:11
          </span>
        </span>
      </ArticleTitle>
      <Section id="section-1">
        <OuterP>
          <b>
            <span class="t-3003-c">
              Angles.
              <span class="t-3003">
                ./content/bt3/bt3.wly:4:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            What angle do the two segments {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:5:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $AB$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:5:40
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:5:40
            </span>
          </span>
          <Math>
            $AC$
          </Math>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            make with one another if {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:6:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $B = A$
            </Math>
            <span class="t-3003-c">
              ?
              <span class="t-3003">
                ./content/bt3/bt3.wly:6:37
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/through_A.svg"
          local_url="./reader/public/tmp-images/through_A.svg"
          intrinsicWidth={450}
          intrinsicHeight={180}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            We define the angle to be {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:11:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $90^\circ$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:11:41
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} the
            <span class="t-3003">
              ./content/bt3/bt3.wly:11:41
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            average of {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:12:5
            </span>
          </span>
          <Math>
            $70^\circ$
          </Math>
          <span class="t-3003-c">
            {" "} and {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:12:26
            </span>
          </span>
          <NoBreak>
            <Math>
              $110^\circ$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:12:42
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} Of course,
            <span class="t-3003">
              ./content/bt3/bt3.wly:12:42
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            if the angle of approach had been {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:13:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $65^\circ$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:13:49
              </span>
            </span>
          </NoBreak>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            or anything else,
            <span class="t-3003">
              ./content/bt3/bt3.wly:14:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            the average would still be {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:15:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $90^\circ$
            </Math>
            <span class="t-3003-c">
              :
              <span class="t-3003">
                ./content/bt3/bt3.wly:15:42
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/through_A_65deg_without_orange.svg"
          local_url="./reader/public/tmp-images/through_A_65deg_without_orange.svg"
          intrinsicWidth={480}
          intrinsicHeight={170}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            In fact, the angle between a segment
            <span class="t-3003">
              ./content/bt3/bt3.wly:20:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            of length {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:21:5
            </span>
          </span>
          <Math>
            $0$
          </Math>
          <span class="t-3003-c">
            {" "} and {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:21:18
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              any other segment
              <span class="t-3003">
                ./content/bt3/bt3.wly:21:24
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            {" "} is defined
            <span class="t-3003">
              ./content/bt3/bt3.wly:21:42
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            to be {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:22:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $90^\circ$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:22:21
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} (Like it or not.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:22:21
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            In particular, the angle between a segment of {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:28:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            length {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:29:5
            </span>
          </span>
          <Math>
            $0$
          </Math>
          <span class="t-3003-c">
            {" "} and itself is {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:29:15
            </span>
          </span>
          <NoBreak>
            <Math>
              $90^\circ$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:29:40
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:29:40
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            which is just one of the mysteries of
            <span class="t-3003">
              ./content/bt3/bt3.wly:31:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            the universe.
            <span class="t-3003">
              ./content/bt3/bt3.wly:32:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <OuterP>
          <i>
            <span class="t-3003-c">
              Vocabulary.
              <span class="t-3003">
                ./content/bt3/bt3.wly:37:6
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            {" "} Two segments are
            <span class="t-3003">
              ./content/bt3/bt3.wly:37:18
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          <span class="t-3003-c">
            orthogonal
            <span class="t-3003">
              ./content/bt3/bt3.wly:39:7
            </span>
          </span>
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            or
            <span class="t-3003">
              ./content/bt3/bt3.wly:41:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          <span class="t-3003-c">
            perpendicular
            <span class="t-3003">
              ./content/bt3/bt3.wly:43:7
            </span>
          </span>
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            or
            <span class="t-3003">
              ./content/bt3/bt3.wly:45:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          <span class="t-3003-c">
            at a right angle
            <span class="t-3003">
              ./content/bt3/bt3.wly:47:7
            </span>
          </span>
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            if they meet at {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:50:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $90^\circ$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:50:31
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} in either the
            <span class="t-3003">
              ./content/bt3/bt3.wly:50:31
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            ordinary sense or the “segment zero sense” just
            <span class="t-3003">
              ./content/bt3/bt3.wly:51:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            described.
            <span class="t-3003">
              ./content/bt3/bt3.wly:52:5
            </span>
          </span>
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
            <span class="t-3003-c">
              Notation for line segments and distances.
              <span class="t-3003">
                ./content/bt3/bt3.wly:58:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            If {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:59:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $P$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:59:11
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:59:11
            </span>
          </span>
          <Math>
            $Q$
          </Math>
          <span class="t-3003-c">
            {" "} are two points in {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:59:16
            </span>
          </span>
          <Math>
            $\rr^n$
          </Math>
          <span class="t-3003-c">
            {" "} (= “in the
            <span class="t-3003">
              ./content/bt3/bt3.wly:59:42
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            plane or in space”),
            <span class="t-3003">
              ./content/bt3/bt3.wly:60:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            we write
            <span class="t-3003">
              ./content/bt3/bt3.wly:61:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          PQ
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            for the line segment joining {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:67:5
            </span>
          </span>
          <Math>
            $P$
          </Math>
          <span class="t-3003-c">
            {" "} to {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:67:37
            </span>
          </span>
          <NoBreak>
            <Math>
              $Q$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:67:44
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} and
            <span class="t-3003">
              ./content/bt3/bt3.wly:67:44
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \ov&#123;PQ&#125;
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            for the length of that line segment, which is
            <span class="t-3003">
              ./content/bt3/bt3.wly:73:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            also known as the {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:74:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              distance
              <span class="t-3003">
                ./content/bt3/bt3.wly:74:24
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            {" "} from {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:74:33
            </span>
          </span>
          <Math>
            $P$
          </Math>
          <span class="t-3003-c">
            {" "} to {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:74:42
            </span>
          </span>
          <NoBreak>
            <Math>
              $Q$
            </Math>
            <span class="t-3003-c">
              !
              <span class="t-3003">
                ./content/bt3/bt3.wly:74:49
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <Pause />
        <OuterP>
          <i>
            <span class="t-3003-c">
              Nota Bene.
              <span class="t-3003">
                ./content/bt3/bt3.wly:78:6
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            {" "} Be it noted that
            <span class="t-3003">
              ./content/bt3/bt3.wly:78:17
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          PQ
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            is {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:82:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              a set of points
              <span class="t-3003">
                ./content/bt3/bt3.wly:82:9
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            : the set of all points that {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:82:25
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            lie directly between {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:83:5
            </span>
          </span>
          <Math>
            $P$
          </Math>
          <span class="t-3003-c">
            {" "} and {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:83:29
            </span>
          </span>
          <NoBreak>
            <Math>
              $Q$
            </Math>
            <span class="t-3003-c">
              !
              <span class="t-3003">
                ./content/bt3/bt3.wly:83:37
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} (Possibly a {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:83:37
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            single point, if {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:84:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $P = Q$
            </Math>
            <span class="t-3003-c">
              .)
              <span class="t-3003">
                ./content/bt3/bt3.wly:84:29
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} Whereas
            <span class="t-3003">
              ./content/bt3/bt3.wly:84:29
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \ov&#123;PQ&#125;
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            is {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:90:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              a real number
              <span class="t-3003">
                ./content/bt3/bt3.wly:90:9
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            . {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:90:23
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            These are qualitatively different!
            <span class="t-3003">
              ./content/bt3/bt3.wly:92:5
            </span>
          </span>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 1 && <>
      <Pause />
      <Section id="section-3">
        <OuterP>
          <b>
            <span class="t-3003-c">
              Triangles.
              <span class="t-3003">
                ./content/bt3/bt3.wly:95:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            A
            <span class="t-3003">
              ./content/bt3/bt3.wly:96:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          <span class="t-3003-c">
            triangle
            <span class="t-3003">
              ./content/bt3/bt3.wly:98:7
            </span>
          </span>
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            is a triple
            <span class="t-3003">
              ./content/bt3/bt3.wly:100:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          (A, B, C)
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            where {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:106:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $A, B, C \in \rr^n$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:106:30
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} i.e., where {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:106:30
            </span>
          </span>
          <NoBreak>
            <Math>
              $A$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:106:47
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:106:47
            </span>
          </span>
          <Math>
            $B$
          </Math>
          <span class="t-3003-c">
            {" "} and
            <span class="t-3003">
              ./content/bt3/bt3.wly:106:52
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <Math>
            $C$
          </Math>
          <span class="t-3003-c">
            {" "} are points in the plane or in some other-dimensioned
            <span class="t-3003">
              ./content/bt3/bt3.wly:107:8
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            space. (Such as the line, which is {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:108:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $\rr^1$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:108:47
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} or {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:108:47
            </span>
          </span>
          <NoBreak>
            <Math>
              $3$
            </Math>
            <span class="t-3003-c">
              -space,
              <span class="t-3003">
                ./content/bt3/bt3.wly:108:55
              </span>
            </span>
          </NoBreak>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            which is {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:109:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $\rr^3$
            </Math>
            <span class="t-3003-c">
              .)
              <span class="t-3003">
                ./content/bt3/bt3.wly:109:21
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} (Yes: {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:109:21
            </span>
          </span>
          <NoBreak>
            <span class="t-3003-c">
              “
              <span class="t-3003">
                ./content/bt3/bt3.wly:109:21
              </span>
            </span>
            <Math>
              $\rr^2$
            </Math>
            <span class="t-3003-c">
              ”
              <span class="t-3003">
                ./content/bt3/bt3.wly:109:38
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} is the plane!)
            <span class="t-3003">
              ./content/bt3/bt3.wly:109:38
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            We refer to {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:111:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $A$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:111:20
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:111:20
            </span>
          </span>
          <NoBreak>
            <Math>
              $B$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:111:25
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:111:25
            </span>
          </span>
          <Math>
            $C$
          </Math>
          <span class="t-3003-c">
            {" "} as the
            <span class="t-3003">
              ./content/bt3/bt3.wly:111:30
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          <span class="t-3003-c">
            vertices
            <span class="t-3003">
              ./content/bt3/bt3.wly:113:7
            </span>
          </span>
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            of the triangle. (Or “corners” if you're in grade school.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:115:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            From the vertices, we define three other triples:
            <span class="t-3003">
              ./content/bt3/bt3.wly:116:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            the {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:117:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              sides
              <span class="t-3003">
                ./content/bt3/bt3.wly:117:10
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            , {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:117:16
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              side lengths
              <span class="t-3003">
                ./content/bt3/bt3.wly:117:19
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            , and {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:117:32
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              angles
              <span class="t-3003">
                ./content/bt3/bt3.wly:117:39
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            {" "} of the triangle:
            <span class="t-3003">
              ./content/bt3/bt3.wly:117:46
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          (A, B, C)
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <MathBlock>
          $$
          (BC, AC, AB)
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <MathBlock>
          $$
          (\ov&#123;BC&#125;, \ov&#123;AC&#125;, \ov&#123;AB&#125;)
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <MathBlock>
          $$
          (\alpha, \beta, \gamma)
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            (We write ““opposite”” in quotes because the angle is
            <span class="t-3003">
              ./content/bt3/bt3.wly:131:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            opposite the side, not opposite the {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:132:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              length
              <span class="t-3003">
                ./content/bt3/bt3.wly:132:42
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            {" "} of that side.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:132:49
            </span>
          </span>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 2 && <>
      <Pause />
      <Section id="section-4">
        <OuterP>
          <b>
            <span class="t-3003-c">
              Right triangles.
              <span class="t-3003">
                ./content/bt3/bt3.wly:183:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            A {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:184:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              right triangle
              <span class="t-3003">
                ./content/bt3/bt3.wly:184:8
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            {" "} is a triangle having
            <span class="t-3003">
              ./content/bt3/bt3.wly:184:23
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            a right angle. Here are three right triangles,
            <span class="t-3003">
              ./content/bt3/bt3.wly:185:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            having respectively {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:186:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $1$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:186:28
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:186:28
            </span>
          </span>
          <Math>
            $2$
          </Math>
          <span class="t-3003-c">
            {" "} and {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:186:33
            </span>
          </span>
          <Math>
            $3$
          </Math>
          <span class="t-3003-c">
            {" "} right
            <span class="t-3003">
              ./content/bt3/bt3.wly:186:41
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            angles:
            <span class="t-3003">
              ./content/bt3/bt3.wly:187:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/one_two_three.svg"
          local_url="./reader/public/tmp-images/one_two_three.svg"
          intrinsicWidth={490}
          intrinsicHeight={150}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            The third triangle is special: its
            <span class="t-3003">
              ./content/bt3/bt3.wly:192:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            angles sum to {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:193:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $270^\circ$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:193:30
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} (It is the only
            <span class="t-3003">
              ./content/bt3/bt3.wly:193:30
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            triangle with this property.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:194:5
            </span>
          </span>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            For our purposes, a right triangle is {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:196:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              generic
              <span class="t-3003">
                ./content/bt3/bt3.wly:196:44
              </span>
            </span>
          </i>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            if its vertices are distinct, like the triangle
            <span class="t-3003">
              ./content/bt3/bt3.wly:197:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            on the left.
            <span class="t-3003">
              ./content/bt3/bt3.wly:198:5
            </span>
          </span>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 3 && <>
      <Pause />
      <Section id="section-5">
        <OuterP>
          <b>
            <span class="t-3003-c">
              “Hypotenuse” and “legs”.
              <span class="t-3003">
                ./content/bt3/bt3.wly:241:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            Picking a right angle of a right triangle,
            <span class="t-3003">
              ./content/bt3/bt3.wly:242:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            the two sides flanking it are {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:243:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              legs
              <span class="t-3003">
                ./content/bt3/bt3.wly:243:36
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            , the side
            <span class="t-3003">
              ./content/bt3/bt3.wly:243:41
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            opposite is a {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:244:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              hypotenuse
              <span class="t-3003">
                ./content/bt3/bt3.wly:244:20
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            :
            <span class="t-3003">
              ./content/bt3/bt3.wly:244:31
            </span>
          </span>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/pick_an_angle_v2.svg"
          local_url="./reader/public/tmp-images/pick_an_angle_v2.svg"
          intrinsicWidth={490}
          intrinsicHeight={149}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            (Here {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:250:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $a$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:250:14
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:250:14
            </span>
          </span>
          <NoBreak>
            <Math>
              $b$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:250:19
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:250:19
            </span>
          </span>
          <Math>
            $c$
          </Math>
          <span class="t-3003-c">
            {" "} are lengths standing in for
            <span class="t-3003">
              ./content/bt3/bt3.wly:250:24
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            the sides. You have to imagine that the triangles
            <span class="t-3003">
              ./content/bt3/bt3.wly:251:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            in the middle, right, are obtained by flattening
            <span class="t-3003">
              ./content/bt3/bt3.wly:252:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            the triangle on the left.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:253:5
            </span>
          </span>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            For a generic right triangle there is no choice:
            <span class="t-3003">
              ./content/bt3/bt3.wly:255:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            the hypotenuse is the longest side, the legs are
            <span class="t-3003">
              ./content/bt3/bt3.wly:256:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            the two other sides.
            <span class="t-3003">
              ./content/bt3/bt3.wly:257:5
            </span>
          </span>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 4 && <>
      <Pause />
      <Section id="section-6">
        <OuterP>
          <b>
            <span class="t-3003-c">
              The Pythagorean Theorem.
              <span class="t-3003">
                ./content/bt3/bt3.wly:279:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            Take a generic right triangle with
            <span class="t-3003">
              ./content/bt3/bt3.wly:283:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            side lengths {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:284:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $a$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:284:21
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:284:21
            </span>
          </span>
          <Math>
            $b$
          </Math>
          <span class="t-3003-c">
            {" "} and {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:284:26
            </span>
          </span>
          <NoBreak>
            <Math>
              $c$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:284:34
              </span>
            </span>
          </NoBreak>
          {" "}
          {" "}
          <Math>
            $c$
          </Math>
          <span class="t-3003-c">
            {" "} being the hypotenuse:
            <span class="t-3003">
              ./content/bt3/bt3.wly:285:8
            </span>
          </span>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/a_and_b_should_determine_c_v2.svg"
          local_url="./reader/public/tmp-images/a_and_b_should_determine_c_v2.svg"
          intrinsicWidth={400}
          intrinsicHeight={115}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            Obviously, at the back of our minds, we
            <span class="t-3003">
              ./content/bt3/bt3.wly:294:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            sense that {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:295:5
            </span>
          </span>
          <Math>
            $c$
          </Math>
          <span class="t-3003-c">
            {" "} is uniquely determined (no
            <span class="t-3003">
              ./content/bt3/bt3.wly:295:19
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            choice!) {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:296:5
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <Math>
            $a$
          </Math>
          <span class="t-3003-c">
            {" "} and {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:298:8
            </span>
          </span>
          <NoBreak>
            <Math>
              $b$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:298:16
              </span>
            </span>
          </NoBreak>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            But what is the formula? (Or is there any
            <span class="t-3003">
              ./content/bt3/bt3.wly:300:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            “nice” formula at all? Maybe there isn't.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:301:5
            </span>
          </span>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            The key insight is contained in this diagram:
            <span class="t-3003">
              ./content/bt3/bt3.wly:303:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/four_copies_v2.svg"
          local_url="./reader/public/tmp-images/four_copies_v2.svg"
          intrinsicWidth={250}
          intrinsicHeight={220}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            The reason this diagram is a key insight is
            <span class="t-3003">
              ./content/bt3/bt3.wly:308:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            that {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:309:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $c^2$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:309:15
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} the area of this square...
            <span class="t-3003">
              ./content/bt3/bt3.wly:309:15
            </span>
          </span>
        </OuterP>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            ...is determined by these two other areas,
            <span class="t-3003">
              ./content/bt3/bt3.wly:313:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            given here...
            <span class="t-3003">
              ./content/bt3/bt3.wly:314:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            ...that are {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:318:5
            </span>
          </span>
          <NoBreak>
            <span class="t-3003-c">
              “
              <span class="t-3003">
                ./content/bt3/bt3.wly:318:5
              </span>
            </span>
            <Math>
              $a$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:318:21
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:318:21
            </span>
          </span>
          <NoBreak>
            <Math>
              $b$
            </Math>
            <span class="t-3003-c">
              -stuff”:
              <span class="t-3003">
                ./content/bt3/bt3.wly:318:26
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} the area of the  {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:318:26
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            full square on the left, call it {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:319:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $\A_1$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:319:44
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} is {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:319:44
            </span>
          </span>
          <NoBreak>
            <Math>
              $(a+b)^2$
            </Math>
            <span class="t-3003-c">
              ...
              <span class="t-3003">
                ./content/bt3/bt3.wly:319:58
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            ...while the area of the four triangles on
            <span class="t-3003">
              ./content/bt3/bt3.wly:323:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            the right, that we may collectively call {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:324:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $\A_2$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:324:52
              </span>
            </span>
          </NoBreak>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            is {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:325:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $4\cdot&#123;1\over 2&#125;ab$
            </Math>
            <span class="t-3003-c">
              ...
              <span class="t-3003">
                ./content/bt3/bt3.wly:325:28
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            ...so altogether,
            <span class="t-3003">
              ./content/bt3/bt3.wly:329:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          c^2 = \A_1 - \A_2 = (a+b)^2 - 4\cdot&#123;1\over 2&#125;ab
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            or
            <span class="t-3003">
              ./content/bt3/bt3.wly:335:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          c = \sqrt&#123;(a+b)^2 - 4\cdot&#123;1\over 2&#125;ab&#125;
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            by taking a square root! Though, in reality,
            <span class="t-3003">
              ./content/bt3/bt3.wly:341:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          - 4\cdot&#123;1\over 2&#125;ab = -2ab
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            and
            <span class="t-3003">
              ./content/bt3/bt3.wly:347:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          (a+b)^2 = a^2 + b^2 + 2ab
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            leading to the amazingly simple...
            <span class="t-3003">
              ./content/bt3/bt3.wly:353:5
            </span>
          </span>
        </OuterP>
        <Boxed>
          <MathBlock>
            $$
            c = \sqrt&#123;a^2 + b^2&#125;
            $$
            <MathJaxSvgExportTooltip />
          </MathBlock>
        </Boxed>
        <OuterP>
          <span class="t-3003-c">
            ...or..
            <span class="t-3003">
              ./content/bt3/bt3.wly:360:5
            </span>
          </span>
        </OuterP>
        <Boxed>
          <MathBlock>
            $$
            \,\,c^2 = a^2 + b^2\,\,\up&#123;1.1&#125;\dn&#123;0.3&#125;
            $$
            <MathJaxSvgExportTooltip />
          </MathBlock>
        </Boxed>
        <OuterP>
          <span class="t-3003-c">
            ...after squaring again!!! The latter equation
            <span class="t-3003">
              ./content/bt3/bt3.wly:367:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            is known as the {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:368:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              Pythagorean theorem
              <span class="t-3003">
                ./content/bt3/bt3.wly:368:22
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            .
            <span class="t-3003">
              ./content/bt3/bt3.wly:368:42
            </span>
          </span>
        </OuterP>
        <Pause />
        <OuterP>
          <i>
            <span class="t-3003-c">
              Note on dimensions.
              <span class="t-3003">
                ./content/bt3/bt3.wly:372:6
              </span>
            </span>
          </i>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            Note that in
            <span class="t-3003">
              ./content/bt3/bt3.wly:373:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \te&#123;“&#125;c^2 = a^2 + b^2\te&#123;”&#125;
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            we equate a length squared with a sum of lengths
            <span class="t-3003">
              ./content/bt3/bt3.wly:379:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            squared—apples to apples, as should be—whereas in
            <span class="t-3003">
              ./content/bt3/bt3.wly:380:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \te&#123;“&#125;c = \sqrt&#123;a^2 + b^2&#125;\te&#123;”&#125;
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            we equate a length to a square root of sums of
            <span class="t-3003">
              ./content/bt3/bt3.wly:386:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            lengths squared, which is also “apples to apples”.
            <span class="t-3003">
              ./content/bt3/bt3.wly:387:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            (The square root of an apple squared is an apple.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:388:5
            </span>
          </span>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 5 && <>
      <Pause />
      <Section id="section-7">
        <OuterP>
          <b>
            <span class="t-3003-c">
              The Pythagorean Theorem.
              <span class="t-3003">
                ./content/bt3/bt3.wly:391:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            Given the lengths {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:392:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $a$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:392:26
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:392:26
            </span>
          </span>
          <Math>
            $b$
          </Math>
          <span class="t-3003-c">
            {" "} of the legs,
            <span class="t-3003">
              ./content/bt3/bt3.wly:392:31
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            what is the length {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:393:5
            </span>
          </span>
          <Math>
            $c$
          </Math>
          <span class="t-3003-c">
            {" "} of the hypotenuse?
            <span class="t-3003">
              ./content/bt3/bt3.wly:393:27
            </span>
          </span>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/four_copies_v2.svg"
          local_url="./reader/public/tmp-images/four_copies_v2.svg"
          intrinsicWidth={250}
          intrinsicHeight={220}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            (We've drawn the triangle four times, for
            <span class="t-3003">
              ./content/bt3/bt3.wly:398:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            reasons that will become apparent.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:399:5
            </span>
          </span>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            How big is the square in the middle?
            <span class="t-3003">
              ./content/bt3/bt3.wly:401:5
            </span>
          </span>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            Well,
            <span class="t-3003">
              ./content/bt3/bt3.wly:403:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          c^2
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            big. How big is the square in the middle
            <span class="t-3003">
              ./content/bt3/bt3.wly:409:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            in terms of {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:410:5
            </span>
          </span>
          <Math>
            $a$
          </Math>
          <span class="t-3003-c">
            {" "} and {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:410:20
            </span>
          </span>
          <NoBreak>
            <Math>
              $b$
            </Math>
            <span class="t-3003-c">
              ?
              <span class="t-3003">
                ./content/bt3/bt3.wly:410:28
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/whats_left.svg"
          local_url="./reader/public/tmp-images/whats_left.svg"
          intrinsicWidth={434}
          intrinsicHeight={195}
        />
        <Pause />
        <MathBlock>
          $$
          (a+b)^2 - 4\cdot &#123;ab\over 2&#125;
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            big!! But this is
            <span class="t-3003">
              ./content/bt3/bt3.wly:419:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          a^2 + 2ab + b^2 - 2ab
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            or, in other words,
            <span class="t-3003">
              ./content/bt3/bt3.wly:425:5
            </span>
          </span>
        </OuterP>
        <Boxed>
          <MathBlock>
            $$
            c^2 = a^2 + b^2.
            $$
            <MathJaxSvgExportTooltip />
          </MathBlock>
        </Boxed>
        <OuterP>
          <span class="t-3003-c">
            (The {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:432:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              Pythagorean Theorem
              <span class="t-3003">
                ./content/bt3/bt3.wly:432:11
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            .)
            <span class="t-3003">
              ./content/bt3/bt3.wly:432:31
            </span>
          </span>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            Oh, why is the square in the middle a square?
            <span class="t-3003">
              ./content/bt3/bt3.wly:434:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            At any one of its corners we've used up the
            <span class="t-3003">
              ./content/bt3/bt3.wly:435:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            two other angles of our right triangle, out
            <span class="t-3003">
              ./content/bt3/bt3.wly:436:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            of {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:437:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $180^\circ$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:437:19
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} This leaves a right angle.
            <span class="t-3003">
              ./content/bt3/bt3.wly:437:19
            </span>
          </span>
        </OuterP>
        <Pause />
        <Example>
          <OuterP>
            <b>
              Example 1.
            </b>
            {" "}{" "}
            {" "}
            {" "}
            <span class="t-3003-c">
              For {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:441:9
              </span>
            </span>
            <Math>
              $a=b=1$
            </Math>
            <span class="t-3003-c">
              {" "} we find {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:441:20
              </span>
            </span>
            <NoBreak>
              <Math>
                $c^2=2$
              </Math>
              <span class="t-3003-c">
                ,
                <span class="t-3003">
                  ./content/bt3/bt3.wly:441:36
                </span>
              </span>
            </NoBreak>
            <span class="t-3003-c">
              {" "} i.e.,
              <span class="t-3003">
                ./content/bt3/bt3.wly:441:36
              </span>
            </span>
            {" "}
            {" "}
            {" "}{" "}
            <NoBreak>
              <Math>
                $c=\sqrt&#123;2&#125;$
              </Math>
              <span class="t-3003-c">
                .
                <span class="t-3003">
                  ./content/bt3/bt3.wly:442:21
                </span>
              </span>
            </NoBreak>
            <span class="t-3003-c">
              {" "} (The hypotenuse is the
              <span class="t-3003">
                ./content/bt3/bt3.wly:442:21
              </span>
            </span>
            {" "}
            {" "}
            <span class="t-3003-c">
              longest side. Or tied for longest, see
              <span class="t-3003">
                ./content/bt3/bt3.wly:443:9
              </span>
            </span>
            {" "}
            {" "}
            <span class="t-3003-c">
              imminently.)
              <span class="t-3003">
                ./content/bt3/bt3.wly:444:9
              </span>
            </span>
          </OuterP>
        </Example>
        <Pause />
        <Example>
          <OuterP>
            <b>
              Example 2.
            </b>
            {" "}{" "}
            {" "}
            {" "}
            <span class="t-3003-c">
              For {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:448:9
              </span>
            </span>
            <Math>
              $a=0$
            </Math>
            <span class="t-3003-c">
              {" "} the picture with the four
              <span class="t-3003">
                ./content/bt3/bt3.wly:448:18
              </span>
            </span>
            {" "}
            {" "}
            <span class="t-3003-c">
              triangles is a bit hard to draw. However
              <span class="t-3003">
                ./content/bt3/bt3.wly:449:9
              </span>
            </span>
            {" "}
            {" "}
            {" "}{" "}
            <NoBreak>
              <Math>
                $c=b$
              </Math>
              <span class="t-3003-c">
                ,
                <span class="t-3003">
                  ./content/bt3/bt3.wly:450:14
                </span>
              </span>
            </NoBreak>
            <span class="t-3003-c">
              {" "} and
              <span class="t-3003">
                ./content/bt3/bt3.wly:450:14
              </span>
            </span>
          </OuterP>
          <Pause />
          <MathBlock>
            $$
            b^2 = 0^2 + b^2
            $$
            <MathJaxSvgExportTooltip />
          </MathBlock>
          <Pause />
          <OuterP>
            <span class="t-3003-c">
              is correct. (Including for {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:456:9
              </span>
            </span>
            <NoBreak>
              <Math>
                $b=0$
              </Math>
              <span class="t-3003-c">
                .)
                <span class="t-3003">
                  ./content/bt3/bt3.wly:456:41
                </span>
              </span>
            </NoBreak>
            <span class="t-3003-c">
              {" "} This
              <span class="t-3003">
                ./content/bt3/bt3.wly:456:41
              </span>
            </span>
            {" "}
            {" "}
            <span class="t-3003-c">
              also finishes the proof.
              <span class="t-3003">
                ./content/bt3/bt3.wly:457:9
              </span>
            </span>
          </OuterP>
        </Example>
      </Section>
    </>}
    {visibleRestSections() > 6 && <>
      <Pause />
      <Section id="section-8">
        <OuterP>
          <b>
            <span class="t-3003-c">
              The converse.
              <span class="t-3003">
                ./content/bt3/bt3.wly:461:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            For an arbitrary triangle, call two of the
            <span class="t-3003">
              ./content/bt3/bt3.wly:462:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            sides {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:463:5
            </span>
          </span>
          <Math>
            $a$
          </Math>
          <span class="t-3003-c">
            {" "} and {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:463:14
            </span>
          </span>
          <NoBreak>
            <Math>
              $b$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:463:22
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} the angle in between them
            <span class="t-3003">
              ./content/bt3/bt3.wly:463:22
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <NoBreak>
            <Math>
              $\theta$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:464:13
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} and the remaining side {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:464:13
            </span>
          </span>
          <NoBreak>
            <Math>
              $c$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:464:41
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/hinge.svg"
          local_url="./reader/public/tmp-images/hinge.svg"
          intrinsicWidth={482}
          intrinsicHeight={145}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            Keep {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:469:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $a$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:469:13
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:469:13
            </span>
          </span>
          <Math>
            $b$
          </Math>
          <span class="t-3003-c">
            {" "} fixed, open up the angle
            <span class="t-3003">
              ./content/bt3/bt3.wly:469:18
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <NoBreak>
            <Math>
              $\theta$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:470:13
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} What happens to {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:470:13
            </span>
          </span>
          <NoBreak>
            <Math>
              $c$
            </Math>
            <span class="t-3003-c">
              ?
              <span class="t-3003">
                ./content/bt3/bt3.wly:470:34
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            (It gets longer.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:472:5
            </span>
          </span>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            In particular, there's only one occasion
            <span class="t-3003">
              ./content/bt3/bt3.wly:474:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            on which {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:475:5
            </span>
          </span>
          <Math>
            $c^2$
          </Math>
          <span class="t-3003-c">
            {" "} can equal {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:475:19
            </span>
          </span>
          <NoBreak>
            <Math>
              $a^2+b^2$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:475:39
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} and
            <span class="t-3003">
              ./content/bt3/bt3.wly:475:39
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            we know of one such occasion, namely
            <span class="t-3003">
              ./content/bt3/bt3.wly:476:5
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <NoBreak>
            <Math>
              $\theta=90^\circ$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:477:22
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} Thus
            <span class="t-3003">
              ./content/bt3/bt3.wly:477:22
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplay>
          <span class="t-3003-c">
            if {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:479:7
            </span>
          </span>
          <Math>
            $c^2=a^2+b^2$
          </Math>
          <span class="t-3003-c">
            {" "} then {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:479:23
            </span>
          </span>
          <Math>
            $\theta=90^\circ$
          </Math>
        </CentralDisplay>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            which is the {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:481:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              converse
              <span class="t-3003">
                ./content/bt3/bt3.wly:481:19
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            {" "} of the Pythagorean
            <span class="t-3003">
              ./content/bt3/bt3.wly:481:28
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            Theorem. Actually we've just obtained the
            <span class="t-3003">
              ./content/bt3/bt3.wly:482:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            entire
            <span class="t-3003">
              ./content/bt3/bt3.wly:483:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          <span class="t-3003-c">
            Tripartite Classification™
            <span class="t-3003">
              ./content/bt3/bt3.wly:485:7
            </span>
          </span>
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
            <MathJaxSvgExportTooltip />
          </MathBlock>
        </Boxed>
        <OuterP>
          <NoBreak>
            <span class="t-3003-c">
              (“
              <span class="t-3003">
                ./content/bt3/bt3.wly:496:5
              </span>
            </span>
            <Math>
              $\iff$
            </Math>
            <span class="t-3003-c">
              ”
              <span class="t-3003">
                ./content/bt3/bt3.wly:496:13
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} means “if and only if”.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:496:13
            </span>
          </span>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            If {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:498:5
            </span>
          </span>
          <Math>
            $a$
          </Math>
          <span class="t-3003-c">
            {" "} or {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:498:11
            </span>
          </span>
          <Math>
            $b$
          </Math>
          <span class="t-3003-c">
            {" "} is {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:498:18
            </span>
          </span>
          <Math>
            $0$
          </Math>
          <span class="t-3003-c">
            {" "} you can't open up
            <span class="t-3003">
              ./content/bt3/bt3.wly:498:25
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            the angle. In this case you're stuck on
            <span class="t-3003">
              ./content/bt3/bt3.wly:499:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            line {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:500:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $2$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:500:13
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} on both sides of the {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:500:13
            </span>
          </span>
          <NoBreak>
            <span class="t-3003-c">
              “
              <span class="t-3003">
                ./content/bt3/bt3.wly:500:13
              </span>
            </span>
            <Math>
              $\iff$
            </Math>
            <span class="t-3003-c">
              ”.
              <span class="t-3003">
                ./content/bt3/bt3.wly:500:43
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <Pause />
        <Example>
          <OuterP>
            <b>
              Example 3.
            </b>
            {" "}{" "}
            {" "}
            {" "}
            <span class="t-3003-c">
              A triangle in the plane has sides {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:504:9
              </span>
            </span>
            <NoBreak>
              <Math>
                $3$
              </Math>
              <span class="t-3003-c">
                ,
                <span class="t-3003">
                  ./content/bt3/bt3.wly:504:46
                </span>
              </span>
            </NoBreak>
            {" "}
            {" "}
            <NoBreak>
              <Math>
                $4$
              </Math>
              <span class="t-3003-c">
                ,
                <span class="t-3003">
                  ./content/bt3/bt3.wly:505:12
                </span>
              </span>
            </NoBreak>
            <span class="t-3003-c">
              {" "} {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:505:12
              </span>
            </span>
            <NoBreak>
              <Math>
                $5$
              </Math>
              <span class="t-3003-c">
                .
                <span class="t-3003">
                  ./content/bt3/bt3.wly:505:17
                </span>
              </span>
            </NoBreak>
            <span class="t-3003-c">
              {" "} Is it a right triangle?
              <span class="t-3003">
                ./content/bt3/bt3.wly:505:17
              </span>
            </span>
          </OuterP>
          <Pause />
          <MathBlock>
            $$
            5^2=3^2+4^2
            $$
            <MathJaxSvgExportTooltip />
          </MathBlock>
          <Pause />
          <OuterP>
            <span class="t-3003-c">
              (Yes.)
              <span class="t-3003">
                ./content/bt3/bt3.wly:511:9
              </span>
            </span>
          </OuterP>
        </Example>
        <Pause />
        <Example>
          <OuterP>
            <b>
              Example 4.
            </b>
            {" "}{" "}
            {" "}
            {" "}
            <span class="t-3003-c">
              Same question for the red triangle
              <span class="t-3003">
                ./content/bt3/bt3.wly:515:9
              </span>
            </span>
            {" "}
            {" "}
            <span class="t-3003-c">
              in {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:516:9
              </span>
            </span>
            <NoBreak>
              <Math>
                $3$
              </Math>
              <span class="t-3003-c">
                -dimensional
                <span class="t-3003">
                  ./content/bt3/bt3.wly:516:15
                </span>
              </span>
            </NoBreak>
            <span class="t-3003-c">
              {" "} space:
              <span class="t-3003">
                ./content/bt3/bt3.wly:516:15
              </span>
            </span>
          </OuterP>
          <Pause />
          <Image
            src="/tmp-images/three_faces.svg"
            local_url="./reader/public/tmp-images/three_faces.svg"
            intrinsicWidth={288}
            intrinsicHeight={243}
          />
          <Pause />
          <OuterP>
            <span class="t-3003-c">
              (This is a cube of side {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:521:9
              </span>
            </span>
            <NoBreak>
              <Math>
                $1$
              </Math>
              <span class="t-3003-c">
                .)
                <span class="t-3003">
                  ./content/bt3/bt3.wly:521:36
                </span>
              </span>
            </NoBreak>
          </OuterP>
          <OuterP class="indent-10">
            <span class="t-3003-c">
              Well, each side of the triangle is
              <span class="t-3003">
                ./content/bt3/bt3.wly:523:9
              </span>
            </span>
            {" "}
            {" "}
            <span class="t-3003-c">
              the diagonal of a square of side {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:524:9
              </span>
            </span>
            <NoBreak>
              <Math>
                $1$
              </Math>
              <span class="t-3003-c">
                ,
                <span class="t-3003">
                  ./content/bt3/bt3.wly:524:45
                </span>
              </span>
            </NoBreak>
            {" "}{" "}
            {" "}
            {" "}
            <span class="t-3003-c">
              so each has length {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:525:9
              </span>
            </span>
            <NoBreak>
              <Math>
                $\sqrt&#123;2&#125;$
              </Math>
              <span class="t-3003-c">
                .
                <span class="t-3003">
                  ./content/bt3/bt3.wly:525:38
                </span>
              </span>
            </NoBreak>
            <span class="t-3003-c">
              {" "} Thus
              <span class="t-3003">
                ./content/bt3/bt3.wly:525:38
              </span>
            </span>
          </OuterP>
          <Pause />
          <MathBlock>
            $$
            c^2=2&lt;2+2=a^2+b^2
            $$
            <MathJaxSvgExportTooltip />
          </MathBlock>
          <Pause />
          <OuterP>
            <span class="t-3003-c">
              whichever side we call {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:531:9
              </span>
            </span>
            <NoBreak>
              <Math>
                $c$
              </Math>
              <span class="t-3003-c">
                .
                <span class="t-3003">
                  ./content/bt3/bt3.wly:531:35
                </span>
              </span>
            </NoBreak>
            <span class="t-3003-c">
              {" "} All three
              <span class="t-3003">
                ./content/bt3/bt3.wly:531:35
              </span>
            </span>
            {" "}
            {" "}
            <span class="t-3003-c">
              angles are {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:532:9
              </span>
            </span>
            <NoBreak>
              <Math>
                $&lt;90^\circ$
              </Math>
              <span class="t-3003-c">
                .
                <span class="t-3003">
                  ./content/bt3/bt3.wly:532:31
                </span>
              </span>
            </NoBreak>
          </OuterP>
          <OuterP class="indent-10">
            <span class="t-3003-c">
              (Or, having noticed that the three
              <span class="t-3003">
                ./content/bt3/bt3.wly:534:9
              </span>
            </span>
            {" "}
            {" "}
            <span class="t-3003-c">
              sides are equal, we could have divided
              <span class="t-3003">
                ./content/bt3/bt3.wly:535:9
              </span>
            </span>
            {" "}
            {" "}
            {" "}{" "}
            <Math>
              $180^\circ$
            </Math>
            <span class="t-3003-c">
              {" "} by {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:536:20
              </span>
            </span>
            <NoBreak>
              <Math>
                $3$
              </Math>
              <span class="t-3003-c">
                .)
                <span class="t-3003">
                  ./content/bt3/bt3.wly:536:27
                </span>
              </span>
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
            <span class="t-3003-c">
              The distance formula in the plane.
              <span class="t-3003">
                ./content/bt3/bt3.wly:540:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            What is the distance {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:541:5
            </span>
          </span>
          <Math>
            $\overline&#123;PQ&#125;$
          </Math>
          <span class="t-3003-c">
            {" "} from
            <span class="t-3003">
              ./content/bt3/bt3.wly:541:41
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <Math>
            $P=(x_1,y_1)$
          </Math>
          <span class="t-3003-c">
            {" "} to {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:542:18
            </span>
          </span>
          <NoBreak>
            <Math>
              $Q=(x_2,y_2)$
            </Math>
            <span class="t-3003-c">
              ?
              <span class="t-3003">
                ./content/bt3/bt3.wly:542:35
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/two_coordinates.svg"
          local_url="./reader/public/tmp-images/two_coordinates.svg"
          intrinsicWidth={373}
          intrinsicHeight={223}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            The horizontal leg, for example, has length
            <span class="t-3003">
              ./content/bt3/bt3.wly:547:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          x_2-x_1
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            ...oops, in our picture this is negative.
            <span class="t-3003">
              ./content/bt3/bt3.wly:553:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            Well, the {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:554:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              square
              <span class="t-3003">
                ./content/bt3/bt3.wly:554:16
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            {" "} of its length is
            <span class="t-3003">
              ./content/bt3/bt3.wly:554:23
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <NoBreak>
            <Math>
              $(x_2-x_1)^2$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:555:18
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} in anybody's picture.
            <span class="t-3003">
              ./content/bt3/bt3.wly:555:18
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            Similarly for the vertical leg. So
            <span class="t-3003">
              ./content/bt3/bt3.wly:556:5
            </span>
          </span>
        </OuterP>
        <Boxed>
          <MathBlock>
            $$
            \overline&#123;PQ&#125;=\sqrt&#123;(x_2-x_1)^2+(y_2-y_1)^2&#125;.
            $$
            <MathJaxSvgExportTooltip />
          </MathBlock>
        </Boxed>
        <OuterP>
          <span class="t-3003-c">
            (And if {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:563:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $x_1=x_2$
            </Math>
            <span class="t-3003-c">
              ?
              <span class="t-3003">
                ./content/bt3/bt3.wly:563:22
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} We've gone to some
            <span class="t-3003">
              ./content/bt3/bt3.wly:563:22
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            lengths to make sure we still have a
            <span class="t-3003">
              ./content/bt3/bt3.wly:564:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            right triangle.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:565:5
            </span>
          </span>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 8 && <>
      <Pause />
      <Section id="section-10">
        <OuterP>
          <b>
            <span class="t-3003-c">
              The distance formula in {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:569:6
              </span>
            </span>
            <Math>
              $3$
            </Math>
            <span class="t-3003-c">
              {" "} dimensions.
              <span class="t-3003">
                ./content/bt3/bt3.wly:569:33
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            To get from {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:570:5
            </span>
          </span>
          <Math>
            $P=(x_1,y_1,z_1)$
          </Math>
          <span class="t-3003-c">
            {" "} to
            <span class="t-3003">
              ./content/bt3/bt3.wly:570:34
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <NoBreak>
            <Math>
              $Q=(x_2,y_2,z_2)$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:571:22
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} go first to
            <span class="t-3003">
              ./content/bt3/bt3.wly:571:22
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <NoBreak>
            <Math>
              $R=(x_2,y_2,z_1)$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:572:22
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} then take the elevator:
            <span class="t-3003">
              ./content/bt3/bt3.wly:572:22
            </span>
          </span>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/elevator.svg"
          local_url="./reader/public/tmp-images/elevator.svg"
          intrinsicWidth={393}
          intrinsicHeight={249}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            By Pythagoras,
            <span class="t-3003">
              ./content/bt3/bt3.wly:577:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \overline&#123;PQ&#125;^2 = \overline&#123;PR&#125;^2+(z_2-z_1)^2.
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            But {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:583:5
            </span>
          </span>
          <Math>
            $\overline&#123;PR&#125;^2$
          </Math>
          <span class="t-3003-c">
            {" "} is precisely the thing
            <span class="t-3003">
              ./content/bt3/bt3.wly:583:26
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            we just took the square root of in the
            <span class="t-3003">
              ./content/bt3/bt3.wly:584:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            preceding section!! So
            <span class="t-3003">
              ./content/bt3/bt3.wly:585:5
            </span>
          </span>
        </OuterP>
        <Boxed>
          <MathBlock>
            $$
            \overline&#123;PQ&#125;=\sqrt&#123;(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2&#125;.
            $$
            <MathJaxSvgExportTooltip />
          </MathBlock>
        </Boxed>
      </Section>
    </>}
    {visibleRestSections() > 9 && <>
      <Pause />
      <Section id="section-11">
        <OuterP>
          <b>
            <span class="t-3003-c">
              The distance formula in {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:594:6
              </span>
            </span>
            <Math>
              $n$
            </Math>
            <span class="t-3003-c">
              {" "} dimensions.
              <span class="t-3003">
                ./content/bt3/bt3.wly:594:33
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            We're running out of letters. Let
            <span class="t-3003">
              ./content/bt3/bt3.wly:595:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          P=(x_1,\ldots,x_n),\qquad Q=(y_1,\ldots,y_n)
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            be two points in {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:601:5
            </span>
          </span>
          <Math>
            $\rr^n$
          </Math>
          <span class="t-3003-c">
            {" "} (i.e., two lists of
            <span class="t-3003">
              ./content/bt3/bt3.wly:601:29
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <Math>
            $n$
          </Math>
          <span class="t-3003-c">
            {" "} real numbers apiece). Then
            <span class="t-3003">
              ./content/bt3/bt3.wly:602:8
            </span>
          </span>
        </OuterP>
        <Boxed>
          <MathBlock>
            $$
            \overline&#123;PQ&#125;=\sqrt&#123;(x_1-y_1)^2+\ldots+(x_n-y_n)^2&#125;
            $$
            <MathJaxSvgExportTooltip />
          </MathBlock>
        </Boxed>
        <OuterP>
          <span class="t-3003-c">
            or, in the so-called {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:609:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              sigma notation
              <span class="t-3003">
                ./content/bt3/bt3.wly:609:27
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            ,
            <span class="t-3003">
              ./content/bt3/bt3.wly:609:42
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \overline&#123;PQ&#125;=\sqrt&#123;\sum_&#123;i=1&#125;^n (x_i-y_i)^2&#125;.
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            The big Greek {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:615:5
            </span>
          </span>
          <NoBreak>
            <span class="t-3003-c">
              “
              <span class="t-3003">
                ./content/bt3/bt3.wly:615:5
              </span>
            </span>
            <Math>
              $\Sigma$
            </Math>
            <span class="t-3003-c">
              ”
              <span class="t-3003">
                ./content/bt3/bt3.wly:615:28
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} says to add up
            <span class="t-3003">
              ./content/bt3/bt3.wly:615:28
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            what's to its right, once for {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:616:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $i=1$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:616:40
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} once
            <span class="t-3003">
              ./content/bt3/bt3.wly:616:40
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            for {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:617:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $i=2$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:617:14
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} ... up to and including {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:617:14
            </span>
          </span>
          <NoBreak>
            <Math>
              $i=n$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:617:45
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            For {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:619:5
            </span>
          </span>
          <Math>
            $4$
          </Math>
          <span class="t-3003-c">
            {" "} and higher dimensions we tear up
            <span class="t-3003">
              ./content/bt3/bt3.wly:619:12
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            the pictures and rely directly on coordinates.
            <span class="t-3003">
              ./content/bt3/bt3.wly:620:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            What were previously
            <span class="t-3003">
              ./content/bt3/bt3.wly:621:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          <span class="t-3003-c">
            deductions
            <span class="t-3003">
              ./content/bt3/bt3.wly:623:7
            </span>
          </span>
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            become
            <span class="t-3003">
              ./content/bt3/bt3.wly:625:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          <span class="t-3003-c">
            definitions
            <span class="t-3003">
              ./content/bt3/bt3.wly:627:7
            </span>
          </span>
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            in this new setting. (Anyway our deductions
            <span class="t-3003">
              ./content/bt3/bt3.wly:629:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            were somewhat squishy. E.g., who said we
            <span class="t-3003">
              ./content/bt3/bt3.wly:630:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            could pick up a triangle and turn it around
            <span class="t-3003">
              ./content/bt3/bt3.wly:631:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            without changing any of its lengths?)
            <span class="t-3003">
              ./content/bt3/bt3.wly:632:5
            </span>
          </span>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 10 && <>
      <Pause />
      <Section id="section-12">
        <OuterP>
          <b>
            <span class="t-3003-c">
              The distance formula in {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:636:6
              </span>
            </span>
            <Math>
              $1$
            </Math>
            <span class="t-3003-c">
              {" "} dimension.
              <span class="t-3003">
                ./content/bt3/bt3.wly:636:33
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            Just checking:
            <span class="t-3003">
              ./content/bt3/bt3.wly:637:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \sqrt&#123;(x_1-y_1)^2&#125;=|x_1-y_1|.
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            (Checks.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:643:5
            </span>
          </span>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 11 && <>
      <Pause />
      <Section id="section-13">
        <OuterP>
          <b>
            <span class="t-3003-c">
              Circle equations.
              <span class="t-3003">
                ./content/bt3/bt3.wly:647:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            What does
            <span class="t-3003">
              ./content/bt3/bt3.wly:648:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          (x-16)^2+(y-4)^2=121
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            mean, in human terms?
            <span class="t-3003">
              ./content/bt3/bt3.wly:654:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/one_twenty_one.svg"
          local_url="./reader/public/tmp-images/one_twenty_one.svg"
          intrinsicWidth={325}
          intrinsicHeight={245}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            It means that {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:659:5
            </span>
          </span>
          <Math>
            $(x,y)$
          </Math>
          <span class="t-3003-c">
            {" "} is at distance {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:659:26
            </span>
          </span>
          <Math>
            $11$
          </Math>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            from {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:660:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $(16,4)$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:660:18
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} I.e., it's the equation of
            <span class="t-3003">
              ./content/bt3/bt3.wly:660:18
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            a circle of center {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:661:5
            </span>
          </span>
          <Math>
            $(16,4)$
          </Math>
          <span class="t-3003-c">
            {" "} and radius {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:661:32
            </span>
          </span>
          <NoBreak>
            <Math>
              $11$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:661:48
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            Generally the equation of the circle of
            <span class="t-3003">
              ./content/bt3/bt3.wly:663:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            center {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:664:5
            </span>
          </span>
          <Math>
            $(a,b)$
          </Math>
          <span class="t-3003-c">
            {" "} and radius {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:664:19
            </span>
          </span>
          <Math>
            $r$
          </Math>
          <span class="t-3003-c">
            {" "} is
            <span class="t-3003">
              ./content/bt3/bt3.wly:664:34
            </span>
          </span>
        </OuterP>
        <Boxed>
          <MathBlock>
            $$
            (x-a)^2+(y-b)^2=r^2.
            $$
            <MathJaxSvgExportTooltip />
          </MathBlock>
        </Boxed>
        <OuterP>
          <NoBreak>
            <span class="t-3003-c">
              (
              <span class="t-3003">
                ./content/bt3/bt3.wly:671:5
              </span>
            </span>
            <Math>
              $r\geq 0$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:671:15
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} Our circles can be quite small.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:671:15
            </span>
          </span>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 12 && <>
      <Pause />
      <Section id="section-14">
        <OuterP>
          <b>
            <span class="t-3003-c">
              The unit circle.
              <span class="t-3003">
                ./content/bt3/bt3.wly:675:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            For the circle of radius {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:676:5
            </span>
          </span>
          <Math>
            $1$
          </Math>
          <span class="t-3003-c">
            {" "} centered at
            <span class="t-3003">
              ./content/bt3/bt3.wly:676:33
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <NoBreak>
            <Math>
              $(0,0)$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:677:12
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} a.k.a. the {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:677:12
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              unit circle
              <span class="t-3003">
                ./content/bt3/bt3.wly:677:26
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            , this gives
            <span class="t-3003">
              ./content/bt3/bt3.wly:677:38
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          x^2+y^2=1.
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            Solving for {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:683:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $y$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:683:20
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          y=\pm\sqrt&#123;1-x^2&#125;.
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            The {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:689:5
            </span>
          </span>
          <NoBreak>
            <span class="t-3003-c">
              “
              <span class="t-3003">
                ./content/bt3/bt3.wly:689:5
              </span>
            </span>
            <Math>
              $+$
            </Math>
            <span class="t-3003-c">
              ”
              <span class="t-3003">
                ./content/bt3/bt3.wly:689:13
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} is the top half of the circle,
            <span class="t-3003">
              ./content/bt3/bt3.wly:689:13
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            the {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:690:5
            </span>
          </span>
          <NoBreak>
            <span class="t-3003-c">
              “
              <span class="t-3003">
                ./content/bt3/bt3.wly:690:5
              </span>
            </span>
            <Math>
              $-$
            </Math>
            <span class="t-3003-c">
              ”
              <span class="t-3003">
                ./content/bt3/bt3.wly:690:13
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} is the bottom half:
            <span class="t-3003">
              ./content/bt3/bt3.wly:690:13
            </span>
          </span>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/top_bottom.svg"
          local_url="./reader/public/tmp-images/top_bottom.svg"
          intrinsicWidth={430}
          intrinsicHeight={234}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            (For {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:695:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $-1\leq x\leq 1$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:695:26
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} Both parties claim
            <span class="t-3003">
              ./content/bt3/bt3.wly:695:26
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            the two endpoints.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:696:5
            </span>
          </span>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            Solving for {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:698:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $x$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:698:20
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          x=\pm\sqrt&#123;1-y^2&#125;
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            gives us the other two halves of the circle:
            <span class="t-3003">
              ./content/bt3/bt3.wly:704:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/right_left.svg"
          local_url="./reader/public/tmp-images/right_left.svg"
          intrinsicWidth={430}
          intrinsicHeight={234}
        />
        <Pause />
        <OuterP>
          <NoBreak>
            <span class="t-3003-c">
              (
              <span class="t-3003">
                ./content/bt3/bt3.wly:709:5
              </span>
            </span>
            <Math>
              $-1\leq y\leq 1$
            </Math>
            <span class="t-3003-c">
              .)
              <span class="t-3003">
                ./content/bt3/bt3.wly:709:22
              </span>
            </span>
          </NoBreak>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 13 && <>
      <Pause />
      <Section id="section-15">
        <OuterP>
          <b>
            <span class="t-3003-c">
              Vectors.
              <span class="t-3003">
                ./content/bt3/bt3.wly:713:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            A {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:714:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              vector
              <span class="t-3003">
                ./content/bt3/bt3.wly:714:8
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            {" "} is a point. E.g., the vector
            <span class="t-3003">
              ./content/bt3/bt3.wly:714:15
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <Math>
            $(1,3)$
          </Math>
          <span class="t-3003-c">
            {" "} is the point {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:715:12
            </span>
          </span>
          <NoBreak>
            <Math>
              $(1,3)$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:715:33
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            However we draw it as follows:
            <span class="t-3003">
              ./content/bt3/bt3.wly:717:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/point_arrow.svg"
          local_url="./reader/public/tmp-images/point_arrow.svg"
          intrinsicWidth={228}
          intrinsicHeight={201}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            ...or as follows:
            <span class="t-3003">
              ./content/bt3/bt3.wly:722:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/three_arrows.svg"
          local_url="./reader/public/tmp-images/three_arrows.svg"
          intrinsicWidth={383}
          intrinsicHeight={239}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            (All three arrows are the vector {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:727:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $(1,3)$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:727:45
              </span>
            </span>
          </NoBreak>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            The vector has no opinion of where you
            <span class="t-3003">
              ./content/bt3/bt3.wly:728:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            start. You go {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:729:5
            </span>
          </span>
          <Math>
            $1$
          </Math>
          <span class="t-3003-c">
            {" "} to the right, {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:729:22
            </span>
          </span>
          <Math>
            $3$
          </Math>
          <span class="t-3003-c">
            {" "} up.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:729:40
            </span>
          </span>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            To advertise that a point {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:731:5
            </span>
          </span>
          <Math>
            $x$
          </Math>
          <span class="t-3003-c">
            {" "} is being
            <span class="t-3003">
              ./content/bt3/bt3.wly:731:34
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            thought of as a vector we sometimes put
            <span class="t-3003">
              ./content/bt3/bt3.wly:732:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            a little arrow on top of it, as in {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:733:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $\vec&#123;x&#125;$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:733:49
              </span>
            </span>
          </NoBreak>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 14 && <>
      <Pause />
      <Section id="section-16">
        <OuterP>
          <b>
            <span class="t-3003-c">
              Length of a vector.
              <span class="t-3003">
                ./content/bt3/bt3.wly:737:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            The length of {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:738:5
            </span>
          </span>
          <Math>
            $(1,3)$
          </Math>
          <span class="t-3003-c">
            {" "} is
            <span class="t-3003">
              ./content/bt3/bt3.wly:738:26
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \sqrt&#123;1^2+3^2&#125;=\sqrt&#123;10&#125;
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            because this is the length of the arrow.
            <span class="t-3003">
              ./content/bt3/bt3.wly:744:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            (Any one of the three.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:745:5
            </span>
          </span>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            The length of a vector {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:747:5
            </span>
          </span>
          <Math>
            $\vec&#123;x&#125;$
          </Math>
          <span class="t-3003-c">
            {" "} is also
            <span class="t-3003">
              ./content/bt3/bt3.wly:747:37
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            known as its {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:748:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              norm
              <span class="t-3003">
                ./content/bt3/bt3.wly:748:19
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            , written {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:748:24
            </span>
          </span>
          <NoBreak>
            <Math>
              $\Vert\vec&#123;x&#125;\Vert$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:748:53
              </span>
            </span>
          </NoBreak>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            Thus for {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:749:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $\vec&#123;x&#125;=(x_1,\ldots,x_n)$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:749:40
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \Vert\vec&#123;x&#125;\Vert=\sqrt&#123;x_1^2+\ldots+x_n^2&#125;
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            by the distance formula, the other point
            <span class="t-3003">
              ./content/bt3/bt3.wly:755:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            being {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:756:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $(0,\ldots,0)$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:756:25
              </span>
            </span>
          </NoBreak>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 15 && <>
      <Pause />
      <Section id="section-17">
        <OuterP>
          <b>
            <span class="t-3003-c">
              Subtracting vectors.
              <span class="t-3003">
                ./content/bt3/bt3.wly:760:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            Subtract coordinate by coordinate:
            <span class="t-3003">
              ./content/bt3/bt3.wly:761:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          (1,3)-(4,1)=(-3,2).
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            Where is {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:767:5
            </span>
          </span>
          <Math>
            $(-3,2)$
          </Math>
          <span class="t-3003-c">
            {" "} in this picture?
            <span class="t-3003">
              ./content/bt3/bt3.wly:767:22
            </span>
          </span>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/where.svg"
          local_url="./reader/public/tmp-images/where.svg"
          intrinsicWidth={306}
          intrinsicHeight={211}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            Here:
            <span class="t-3003">
              ./content/bt3/bt3.wly:772:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/there.svg"
          local_url="./reader/public/tmp-images/there.svg"
          intrinsicWidth={306}
          intrinsicHeight={211}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            To get from {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:777:5
            </span>
          </span>
          <Math>
            $(4,1)$
          </Math>
          <span class="t-3003-c">
            {" "} to {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:777:24
            </span>
          </span>
          <Math>
            $(1,3)$
          </Math>
          <span class="t-3003-c">
            {" "} you go
            <span class="t-3003">
              ./content/bt3/bt3.wly:777:35
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <Math>
            $3$
          </Math>
          <span class="t-3003-c">
            {" "} to the left, {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:778:8
            </span>
          </span>
          <Math>
            $2$
          </Math>
          <span class="t-3003-c">
            {" "} up. Generally,
            <span class="t-3003">
              ./content/bt3/bt3.wly:778:25
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \vec&#123;x&#125;-\vec&#123;y&#125;=(x_1-y_1,\ldots,x_n-y_n)
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            is the arrow going from the tip of
            <span class="t-3003">
              ./content/bt3/bt3.wly:784:5
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <Math>
            $\vec&#123;y&#125;$
          </Math>
          <span class="t-3003-c">
            {" "} to the tip of {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:785:14
            </span>
          </span>
          <NoBreak>
            <Math>
              $\vec&#123;x&#125;$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:785:38
              </span>
            </span>
          </NoBreak>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            (Start the two arrows at the same point.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:786:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            (Also, please note the order, which I
            <span class="t-3003">
              ./content/bt3/bt3.wly:787:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            personally have to check each time.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:788:5
            </span>
          </span>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 16 && <>
      <Pause />
      <Section id="section-18">
        <OuterP>
          <b>
            <span class="t-3003-c">
              The distance formula.
              <span class="t-3003">
                ./content/bt3/bt3.wly:792:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            The distance from {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:793:5
            </span>
          </span>
          <Math>
            $\vec&#123;x&#125;$
          </Math>
          <span class="t-3003-c">
            {" "} to {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:793:32
            </span>
          </span>
          <Math>
            $\vec&#123;y&#125;$
          </Math>
          <span class="t-3003-c">
            {" "} is
            <span class="t-3003">
              ./content/bt3/bt3.wly:793:45
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \Vert\vec&#123;x&#125;-\vec&#123;y&#125;\Vert
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            i.e., the norm of the difference. This is
            <span class="t-3003">
              ./content/bt3/bt3.wly:799:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            the entire distance formula.
            <span class="t-3003">
              ./content/bt3/bt3.wly:800:5
            </span>
          </span>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            (The distance from {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:802:5
            </span>
          </span>
          <Math>
            $(1,3)$
          </Math>
          <span class="t-3003-c">
            {" "} to {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:802:31
            </span>
          </span>
          <NoBreak>
            <Math>
              $(4,1)$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:802:42
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} for
            <span class="t-3003">
              ./content/bt3/bt3.wly:802:42
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            example, is the norm of {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:803:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $(-3,2)$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:803:37
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} i.e.,
            <span class="t-3003">
              ./content/bt3/bt3.wly:803:37
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <NoBreak>
            <Math>
              $\sqrt&#123;13&#125;$
            </Math>
            <span class="t-3003-c">
              .)
              <span class="t-3003">
                ./content/bt3/bt3.wly:804:16
              </span>
            </span>
          </NoBreak>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 17 && <>
      <Pause />
      <Section id="section-19">
        <OuterP>
          <b>
            <span class="t-3003-c">
              The Kalicki form.
              <span class="t-3003">
                ./content/bt3/bt3.wly:808:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            What happens if we square the distance
            <span class="t-3003">
              ./content/bt3/bt3.wly:809:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            formula and multiply everything out?
            <span class="t-3003">
              ./content/bt3/bt3.wly:810:5
            </span>
          </span>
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
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            In other words,
            <span class="t-3003">
              ./content/bt3/bt3.wly:822:5
            </span>
          </span>
        </OuterP>
        <Boxed>
          <MathBlock>
            $$
            \Vert\vec&#123;x&#125;-\vec&#123;y&#125;\Vert^2
            =\Vert\vec&#123;x&#125;\Vert^2+\Vert\vec&#123;y&#125;\Vert^2
            -2\sum_&#123;i=1&#125;^n x_i y_i.
            $$
            <MathJaxSvgExportTooltip />
          </MathBlock>
        </Boxed>
        <OuterP>
          <span class="t-3003-c">
            We'll refer to this as the {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:831:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              Kalicki form
              <span class="t-3003">
                ./content/bt3/bt3.wly:831:33
              </span>
            </span>
          </i>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            of the distance squared formula. (The name
            <span class="t-3003">
              ./content/bt3/bt3.wly:832:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            is an invention of ours.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:833:5
            </span>
          </span>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 18 && <>
      <Pause />
      <Section id="section-20">
        <OuterP>
          <b>
            <span class="t-3003-c">
              Are these two vectors orthogonal?
              <span class="t-3003">
                ./content/bt3/bt3.wly:837:6
              </span>
            </span>
          </b>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \vec&#123;x&#125;=(5,5,4),\qquad \vec&#123;y&#125;=(5,-4,-1).
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            Well, there's a triangle here:
            <span class="t-3003">
              ./content/bt3/bt3.wly:843:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/tip_to_tip.svg"
          local_url="./reader/public/tmp-images/tip_to_tip.svg"
          intrinsicWidth={239}
          intrinsicHeight={170}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            Call the angle between the vectors {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:848:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $\theta$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:848:48
              </span>
            </span>
          </NoBreak>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            By the Tripartite Classification™ we need
            <span class="t-3003">
              ./content/bt3/bt3.wly:849:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            to compare
            <span class="t-3003">
              ./content/bt3/bt3.wly:850:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \Vert\vec&#123;x&#125;-\vec&#123;y&#125;\Vert^2
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            with
            <span class="t-3003">
              ./content/bt3/bt3.wly:856:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \Vert\vec&#123;x&#125;\Vert^2+\Vert\vec&#123;y&#125;\Vert^2.
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            But the Kalicki form tells us EXACTLY how
            <span class="t-3003">
              ./content/bt3/bt3.wly:862:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            much the first falls short of the second!!
            <span class="t-3003">
              ./content/bt3/bt3.wly:863:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          2(x_1y_1+\ldots+x_ny_n).
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            (The amount by which it falls short can
            <span class="t-3003">
              ./content/bt3/bt3.wly:869:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            be negative.) So we need only inquire as
            <span class="t-3003">
              ./content/bt3/bt3.wly:870:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            to the sign of
            <span class="t-3003">
              ./content/bt3/bt3.wly:871:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          x_1y_1+\ldots+x_ny_n.
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            If positive, {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:877:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $\theta&lt;90^\circ$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:877:35
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} If
            <span class="t-3003">
              ./content/bt3/bt3.wly:877:35
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            negative, {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:878:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $\theta&gt;90^\circ$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:878:32
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} If zero,
            <span class="t-3003">
              ./content/bt3/bt3.wly:878:32
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <NoBreak>
            <Math>
              $\theta=90^\circ$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:879:22
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            (In higher dimensions we can lay out the
            <span class="t-3003">
              ./content/bt3/bt3.wly:881:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            three lengths in the plane and use the
            <span class="t-3003">
              ./content/bt3/bt3.wly:882:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            angle in that triangle as our definition
            <span class="t-3003">
              ./content/bt3/bt3.wly:883:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            of {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:884:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $\theta$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:884:16
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} That the three lengths always
            <span class="t-3003">
              ./content/bt3/bt3.wly:884:16
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            fit together is a fact we're skipping.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:885:5
            </span>
          </span>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            In our example,
            <span class="t-3003">
              ./content/bt3/bt3.wly:887:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          5\cdot 5+5\cdot(-4)+4\cdot(-1)=1.
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            (No.) (We're on the {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:893:5
            </span>
          </span>
          <Math>
            $&lt;90^\circ$
          </Math>
          <span class="t-3003-c">
            {" "} side,
            <span class="t-3003">
              ./content/bt3/bt3.wly:893:36
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            by a hair.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:894:5
            </span>
          </span>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 19 && <>
      <Pause />
      <Section id="section-21">
        <OuterP>
          <b>
            <span class="t-3003-c">
              The dot product.
              <span class="t-3003">
                ./content/bt3/bt3.wly:898:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            The quantity
            <span class="t-3003">
              ./content/bt3/bt3.wly:899:5
            </span>
          </span>
        </OuterP>
        <Boxed>
          <MathBlock>
            $$
            \vec&#123;x&#125;\cdot\vec&#123;y&#125;=x_1y_1+\ldots+x_ny_n
            $$
            <MathJaxSvgExportTooltip />
          </MathBlock>
        </Boxed>
        <OuterP>
          <span class="t-3003-c">
            is called the {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:906:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              dot product
              <span class="t-3003">
                ./content/bt3/bt3.wly:906:20
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            {" "} of {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:906:32
            </span>
          </span>
          <Math>
            $\vec&#123;x&#125;$
          </Math>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            and {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:907:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $\vec&#123;y&#125;$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:907:18
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} Thus, verbally, the Kalicki
            <span class="t-3003">
              ./content/bt3/bt3.wly:907:18
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            form is
            <span class="t-3003">
              ./content/bt3/bt3.wly:908:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplay>
          <span class="t-3003-c">
            norm squared of the first vector
            <span class="t-3003">
              ./content/bt3/bt3.wly:911:5
            </span>
          </span>
          <br />
          <span class="t-3003-c">
            plus norm squared of the second vector
            <span class="t-3003">
              ./content/bt3/bt3.wly:913:5
            </span>
          </span>
          <br />
          <span class="t-3003-c">
            minus twice the dot product
            <span class="t-3003">
              ./content/bt3/bt3.wly:915:5
            </span>
          </span>
        </CentralDisplay>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            for the square of the distance between
            <span class="t-3003">
              ./content/bt3/bt3.wly:918:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            the two vectors.
            <span class="t-3003">
              ./content/bt3/bt3.wly:919:5
            </span>
          </span>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            Also, the angle between two vectors is
            <span class="t-3003">
              ./content/bt3/bt3.wly:921:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            less than, equal to, or greater than
            <span class="t-3003">
              ./content/bt3/bt3.wly:922:5
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <Math>
            $90^\circ$
          </Math>
          <span class="t-3003-c">
            {" "} according as their dot product
            <span class="t-3003">
              ./content/bt3/bt3.wly:923:15
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            is positive, zero, or negative, respectively.
            <span class="t-3003">
              ./content/bt3/bt3.wly:924:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <Example>
          <OuterP>
            <b>
              Example 5.
            </b>
            {" "}{" "}
            {" "}
            {" "}
            <span class="t-3003-c">
              The dot product of the zero vector
              <span class="t-3003">
                ./content/bt3/bt3.wly:928:9
              </span>
            </span>
            {" "}
            {" "}
            {" "}{" "}
            <Math>
              $(0,\ldots,0)$
            </Math>
            <span class="t-3003-c">
              {" "} with ANY vector is {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:929:23
              </span>
            </span>
            <NoBreak>
              <Math>
                $0$
              </Math>
              <span class="t-3003-c">
                .
                <span class="t-3003">
                  ./content/bt3/bt3.wly:929:46
                </span>
              </span>
            </NoBreak>
            {" "}{" "}
            {" "}
            {" "}
            <span class="t-3003-c">
              So the zero vector is orthogonal to
              <span class="t-3003">
                ./content/bt3/bt3.wly:930:9
              </span>
            </span>
            {" "}
            {" "}
            <span class="t-3003-c">
              every vector. Including itself.
              <span class="t-3003">
                ./content/bt3/bt3.wly:931:9
              </span>
            </span>
          </OuterP>
          <OuterP class="indent-10">
            <span class="t-3003-c">
              (See first paragraph of bootcamp.)
              <span class="t-3003">
                ./content/bt3/bt3.wly:933:9
              </span>
            </span>
          </OuterP>
        </Example>
      </Section>
    </>}
  </>;
};