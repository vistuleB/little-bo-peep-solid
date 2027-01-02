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
            As outrageous and/or childish as this
            <span class="t-3003">
              ./content/bt3/bt3.wly:20:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            definition may seem, this is {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:21:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              truly
              <span class="t-3003">
                ./content/bt3/bt3.wly:21:35
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            {" "} how we
            <span class="t-3003">
              ./content/bt3/bt3.wly:21:41
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            define the angle; specifically: {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:22:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              the angle
              <span class="t-3003">
                ./content/bt3/bt3.wly:22:38
              </span>
            </span>
            {" "}
            {" "}
            <span class="t-3003-c">
              between a segment of length {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:23:5
              </span>
            </span>
            <Math>
              $0$
            </Math>
            <span class="t-3003-c">
              {" "} and any other
              <span class="t-3003">
                ./content/bt3/bt3.wly:23:36
              </span>
            </span>
            {" "}
            {" "}
            <span class="t-3003-c">
              segment is defined to be {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:24:5
              </span>
            </span>
            <Math>
              $90^\circ$
            </Math>
          </i>
          <span class="t-3003-c">
            . In
            <span class="t-3003">
              ./content/bt3/bt3.wly:24:41
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            particular, the angle between a segment of
            <span class="t-3003">
              ./content/bt3/bt3.wly:25:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            length {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:26:5
            </span>
          </span>
          <Math>
            $0$
          </Math>
          <span class="t-3003-c">
            {" "} and itself is {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:26:15
            </span>
          </span>
          <Math>
            $90^\circ$
          </Math>
          <span class="t-3003-c">
            {" "} by the
            <span class="t-3003">
              ./content/bt3/bt3.wly:26:40
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            above definition, which is just one of the
            <span class="t-3003">
              ./content/bt3/bt3.wly:27:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            mysteries of the universe, that you'll have
            <span class="t-3003">
              ./content/bt3/bt3.wly:28:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            to get used to!
            <span class="t-3003">
              ./content/bt3/bt3.wly:29:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <OuterP>
          <i>
            <span class="t-3003-c">
              Vocabulary.
              <span class="t-3003">
                ./content/bt3/bt3.wly:41:6
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            {" "} Two segments are
            <span class="t-3003">
              ./content/bt3/bt3.wly:41:18
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          <span class="t-3003-c">
            orthogonal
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
            perpendicular
            <span class="t-3003">
              ./content/bt3/bt3.wly:47:7
            </span>
          </span>
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            or
            <span class="t-3003">
              ./content/bt3/bt3.wly:49:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          <span class="t-3003-c">
            at a right angle
            <span class="t-3003">
              ./content/bt3/bt3.wly:51:7
            </span>
          </span>
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            if they meet at {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:54:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $90^\circ$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:54:31
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} in either the
            <span class="t-3003">
              ./content/bt3/bt3.wly:54:31
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            ordinary sense or the “segment zero sense” just
            <span class="t-3003">
              ./content/bt3/bt3.wly:55:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            described.
            <span class="t-3003">
              ./content/bt3/bt3.wly:56:5
            </span>
          </span>
        </OuterP>
      </Section>
      <Rest />
    </Article>
  );
}

const Rest = () => {
  const visibleRestSections = useShowMore(13);
  return <>
    {visibleRestSections() > 0 && <>
      <Pause />
      <Section id="section-2">
        <OuterP>
          <b>
            <span class="t-3003-c">
              Notation for line segments and distances.
              <span class="t-3003">
                ./content/bt3/bt3.wly:62:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            If {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:63:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $P$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:63:11
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:63:11
            </span>
          </span>
          <Math>
            $Q$
          </Math>
          <span class="t-3003-c">
            {" "} are two points,
            <span class="t-3003">
              ./content/bt3/bt3.wly:63:16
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
            denotes the finite line segment joining {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:71:5
            </span>
          </span>
          <Math>
            $P$
          </Math>
          <span class="t-3003-c">
            {" "} to {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:71:48
            </span>
          </span>
          <NoBreak>
            <Math>
              $Q$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:71:55
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:71:55
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            while
            <span class="t-3003">
              ./content/bt3/bt3.wly:72:5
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
            denotes the length of {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:80:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $PQ$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:80:31
              </span>
            </span>
          </NoBreak>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 1 && <>
      <Pause />
      <Section id="section-3">
        <OuterP>
          <b>
            <span class="t-3003-c">
              Right triangles.
              <span class="t-3003">
                ./content/bt3/bt3.wly:246:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            A {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:247:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              right triangle
              <span class="t-3003">
                ./content/bt3/bt3.wly:247:8
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            {" "} is a triangle having
            <span class="t-3003">
              ./content/bt3/bt3.wly:247:23
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            a right angle. Here are three right triangles,
            <span class="t-3003">
              ./content/bt3/bt3.wly:248:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            having respectively {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:249:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $1$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:249:28
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:249:28
            </span>
          </span>
          <Math>
            $2$
          </Math>
          <span class="t-3003-c">
            {" "} and {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:249:33
            </span>
          </span>
          <Math>
            $3$
          </Math>
          <span class="t-3003-c">
            {" "} right
            <span class="t-3003">
              ./content/bt3/bt3.wly:249:41
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            angles:
            <span class="t-3003">
              ./content/bt3/bt3.wly:250:5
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
            The third triangle is the only (Euclidean)
            <span class="t-3003">
              ./content/bt3/bt3.wly:255:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            triangle on Earth whose angles do not sum
            <span class="t-3003">
              ./content/bt3/bt3.wly:256:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            to {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:257:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $180^\circ$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:257:19
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} Very special!
            <span class="t-3003">
              ./content/bt3/bt3.wly:257:19
            </span>
          </span>
        </OuterP>
        <Pause />
        <OuterP>
          <i>
            <span class="t-3003-c">
              Vocuabulary.
              <span class="t-3003">
                ./content/bt3/bt3.wly:266:6
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:266:19
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            A right triangle is
            <span class="t-3003">
              ./content/bt3/bt3.wly:267:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          <span class="t-3003-c">
            non-degenerate
            <span class="t-3003">
              ./content/bt3/bt3.wly:269:7
            </span>
          </span>
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            if, like the first triangle on the left, its vertices
            <span class="t-3003">
              ./content/bt3/bt3.wly:271:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            are distinct, and
            <span class="t-3003">
              ./content/bt3/bt3.wly:272:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          <span class="t-3003-c">
            degenerate
            <span class="t-3003">
              ./content/bt3/bt3.wly:275:7
            </span>
          </span>
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            if, like the two other triangles, {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:277:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            two or more of its vertices coincide.
            <span class="t-3003">
              ./content/bt3/bt3.wly:278:5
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
              “Hypotenuse” and “legs”.
              <span class="t-3003">
                ./content/bt3/bt3.wly:323:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            The longest side of a right triangle is its
            <span class="t-3003">
              ./content/bt3/bt3.wly:324:5
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <i>
            <span class="t-3003-c">
              hypotenuse
              <span class="t-3003">
                ./content/bt3/bt3.wly:325:6
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            :
            <span class="t-3003">
              ./content/bt3/bt3.wly:325:17
            </span>
          </span>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/pick_an_angle_v7.svg"
          local_url="./reader/public/tmp-images/pick_an_angle_v7.svg"
          intrinsicWidth={490}
          intrinsicHeight={149}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            In the degenerate cases there is more
            <span class="t-3003">
              ./content/bt3/bt3.wly:337:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            than one choice for the hypotenuse. But {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:338:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              in
              <span class="t-3003">
                ./content/bt3/bt3.wly:338:46
              </span>
            </span>
            {" "}
            {" "}
            <span class="t-3003-c">
              all cases the angle opposite the hypotenuse is
              <span class="t-3003">
                ./content/bt3/bt3.wly:339:5
              </span>
            </span>
            {" "}
            {" "}
            <span class="t-3003-c">
              a right angle
              <span class="t-3003">
                ./content/bt3/bt3.wly:340:5
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            .
            <span class="t-3003">
              ./content/bt3/bt3.wly:340:19
            </span>
          </span>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            After the hypotenuse is picked {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:342:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            (with or without choice), {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:344:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            the two other sides are called {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:345:5
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <i>
            <span class="t-3003-c">
              legs
              <span class="t-3003">
                ./content/bt3/bt3.wly:346:6
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            :
            <span class="t-3003">
              ./content/bt3/bt3.wly:346:11
            </span>
          </span>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/hypotenuse_and_legs.svg"
          local_url="./reader/public/tmp-images/hypotenuse_and_legs.svg"
          intrinsicWidth={350}
          intrinsicHeight={255}
        />
      </Section>
    </>}
    {visibleRestSections() > 3 && <>
      <Pause />
      <Section id="section-5">
        <OuterP>
          <b>
            <span class="t-3003-c">
              The Pythagorean Theorem.
              <span class="t-3003">
                ./content/bt3/bt3.wly:400:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            Take a non-degenerate right triangle with
            <span class="t-3003">
              ./content/bt3/bt3.wly:404:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            legs of length {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:405:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $a$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:405:23
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:405:23
            </span>
          </span>
          <Math>
            $b$
          </Math>
          <span class="t-3003-c">
            {" "} and hypotenuse of length {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:405:28
            </span>
          </span>
          <NoBreak>
            <Math>
              $c$
            </Math>
            <span class="t-3003-c">
              :
              <span class="t-3003">
                ./content/bt3/bt3.wly:405:57
              </span>
            </span>
          </NoBreak>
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
              ./content/bt3/bt3.wly:415:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            sense that {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:416:5
            </span>
          </span>
          <Math>
            $c$
          </Math>
          <span class="t-3003-c">
            {" "} is uniquely determined (no
            <span class="t-3003">
              ./content/bt3/bt3.wly:416:19
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            choice!)
            <span class="t-3003">
              ./content/bt3/bt3.wly:417:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            by {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:419:5
            </span>
          </span>
          <Math>
            $a$
          </Math>
          <span class="t-3003-c">
            {" "} and {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:419:11
            </span>
          </span>
          <NoBreak>
            <Math>
              $b$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:419:19
              </span>
            </span>
          </NoBreak>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            But what is the formula? (Or is there any
            <span class="t-3003">
              ./content/bt3/bt3.wly:421:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            “nice” formula at all? Maybe there isn't.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:422:5
            </span>
          </span>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            Start with this diagram:
            <span class="t-3003">
              ./content/bt3/bt3.wly:425:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/four_copies_v2.svg"
          local_url="./reader/public/tmp-images/four_copies_v2.svg"
          intrinsicWidth={250}
          intrinsicHeight={230}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            Then {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:432:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $c^2$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:432:15
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} the area of this square...
            <span class="t-3003">
              ./content/bt3/bt3.wly:432:15
            </span>
          </span>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/four_copies_c_squared.svg"
          local_url="./reader/public/tmp-images/four_copies_c_squared.svg"
          intrinsicWidth={250}
          intrinsicHeight={220}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            ...can be computed as...
            <span class="t-3003">
              ./content/bt3/bt3.wly:437:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/four_copies_both_together.svg"
          local_url="./reader/public/tmp-images/four_copies_both_together.svg"
          intrinsicWidth={550}
          intrinsicHeight={220}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            ...(“area minus area”), where each of {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:442:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            the two areas is
            <span class="t-3003">
              ./content/bt3/bt3.wly:443:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            determined by just {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:444:5
            </span>
          </span>
          <Math>
            $a$
          </Math>
          <span class="t-3003-c">
            {" "} and {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:444:27
            </span>
          </span>
          <NoBreak>
            <Math>
              $b$
            </Math>
            <span class="t-3003-c">
              ;
              <span class="t-3003">
                ./content/bt3/bt3.wly:444:35
              </span>
            </span>
          </NoBreak>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            specifically, the area
            <span class="t-3003">
              ./content/bt3/bt3.wly:445:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            full square on the left, call it {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:446:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $\A_1$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:446:44
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} is {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:446:44
            </span>
          </span>
          <NoBreak>
            <Math>
              $(a+b)^2$
            </Math>
            <span class="t-3003-c">
              ...
              <span class="t-3003">
                ./content/bt3/bt3.wly:446:58
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/four_copies_A1_area_v2.svg"
          local_url="./reader/public/tmp-images/four_copies_A1_area_v2.svg"
          intrinsicWidth={600}
          intrinsicHeight={220}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            ...while the area of the four triangles on the right,
            <span class="t-3003">
              ./content/bt3/bt3.wly:451:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            that we may collectively call {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:452:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $\A_2$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:452:41
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} is
            <span class="t-3003">
              ./content/bt3/bt3.wly:452:41
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <NoBreak>
            <Math>
              $4\cdot&#123;1\over 2&#125;ab$
            </Math>
            <span class="t-3003-c">
              ...
              <span class="t-3003">
                ./content/bt3/bt3.wly:453:25
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/four_copies_A2_area_v2.svg"
          local_url="./reader/public/tmp-images/four_copies_A2_area_v2.svg"
          intrinsicWidth={600}
          intrinsicHeight={220}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            ...so altogether,
            <span class="t-3003">
              ./content/bt3/bt3.wly:458:5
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
              ./content/bt3/bt3.wly:464:5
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
              ./content/bt3/bt3.wly:470:5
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
              ./content/bt3/bt3.wly:476:5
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
              ./content/bt3/bt3.wly:482:5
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
              ./content/bt3/bt3.wly:489:5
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
              ./content/bt3/bt3.wly:496:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            is known as the {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:497:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              Pythagorean theorem
              <span class="t-3003">
                ./content/bt3/bt3.wly:497:22
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            .
            <span class="t-3003">
              ./content/bt3/bt3.wly:497:42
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
                ./content/bt3/bt3.wly:556:9
              </span>
            </span>
            <Math>
              $a=b=1$
            </Math>
            <span class="t-3003-c">
              {" "} we find {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:556:20
              </span>
            </span>
            <NoBreak>
              <Math>
                $c^2=2$
              </Math>
              <span class="t-3003-c">
                ,
                <span class="t-3003">
                  ./content/bt3/bt3.wly:556:36
                </span>
              </span>
            </NoBreak>
            <span class="t-3003-c">
              {" "} i.e.,
              <span class="t-3003">
                ./content/bt3/bt3.wly:556:36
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
                  ./content/bt3/bt3.wly:557:21
                </span>
              </span>
            </NoBreak>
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
                ./content/bt3/bt3.wly:564:9
              </span>
            </span>
            <Math>
              $a=0$
            </Math>
            <span class="t-3003-c">
              {" "} the picture with the four
              <span class="t-3003">
                ./content/bt3/bt3.wly:564:18
              </span>
            </span>
            {" "}
            {" "}
            <span class="t-3003-c">
              triangles is a bit hard to draw. However
              <span class="t-3003">
                ./content/bt3/bt3.wly:565:9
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
                  ./content/bt3/bt3.wly:566:14
                </span>
              </span>
            </NoBreak>
            <span class="t-3003-c">
              {" "} and
              <span class="t-3003">
                ./content/bt3/bt3.wly:566:14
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
                ./content/bt3/bt3.wly:572:9
              </span>
            </span>
            <NoBreak>
              <Math>
                $b=0$
              </Math>
              <span class="t-3003-c">
                .)
                <span class="t-3003">
                  ./content/bt3/bt3.wly:572:41
                </span>
              </span>
            </NoBreak>
          </OuterP>
        </Example>
        <Pause />
        <OuterP>
          <i>
            <span class="t-3003-c">
              Note on dimensions.
              <span class="t-3003">
                ./content/bt3/bt3.wly:576:6
              </span>
            </span>
          </i>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            Note that in
            <span class="t-3003">
              ./content/bt3/bt3.wly:577:5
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
              ./content/bt3/bt3.wly:583:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            squared—apples to apples, as should be—whereas in
            <span class="t-3003">
              ./content/bt3/bt3.wly:584:5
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
              ./content/bt3/bt3.wly:590:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            lengths squared, which is also “apples to apples”.
            <span class="t-3003">
              ./content/bt3/bt3.wly:591:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            (The square root of an apple squared is an apple.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:592:5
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
              The converse.
              <span class="t-3003">
                ./content/bt3/bt3.wly:595:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            For an arbitrary triangle, call two of the
            <span class="t-3003">
              ./content/bt3/bt3.wly:596:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            sides {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:597:5
            </span>
          </span>
          <Math>
            $a$
          </Math>
          <span class="t-3003-c">
            {" "} and {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:597:14
            </span>
          </span>
          <NoBreak>
            <Math>
              $b$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:597:22
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} the angle in between them
            <span class="t-3003">
              ./content/bt3/bt3.wly:597:22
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
                ./content/bt3/bt3.wly:598:13
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} and the remaining side {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:598:13
            </span>
          </span>
          <NoBreak>
            <Math>
              $c$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:598:41
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/hinge.svg"
          local_url="./reader/public/tmp-images/hinge.svg"
          intrinsicWidth={482}
          intrinsicHeight={125}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            Keep {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:603:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $a$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:603:13
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:603:13
            </span>
          </span>
          <Math>
            $b$
          </Math>
          <span class="t-3003-c">
            {" "} fixed, open up the angle
            <span class="t-3003">
              ./content/bt3/bt3.wly:603:18
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <Math>
            $\theta$
          </Math>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:604:13
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            from {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:605:5
            </span>
          </span>
          <Math>
            $0^\circ$
          </Math>
          <span class="t-3003-c">
            {" "} to {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:605:19
            </span>
          </span>
          <NoBreak>
            <Math>
              $180^\circ$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:605:34
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:605:34
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            (Technically: {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:606:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $a \ne 0$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:606:28
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:606:28
            </span>
          </span>
          <NoBreak>
            <Math>
              $b \ne 0$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:606:39
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} or else
            <span class="t-3003">
              ./content/bt3/bt3.wly:606:39
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <Math>
            $\theta$
          </Math>
          <span class="t-3003-c">
            {" "} is stuck at {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:607:13
            </span>
          </span>
          <NoBreak>
            <Math>
              $90^\circ$
            </Math>
            <span class="t-3003-c">
              .)
              <span class="t-3003">
                ./content/bt3/bt3.wly:607:36
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            Then {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:612:5
            </span>
          </span>
          <Math>
            $c$
          </Math>
          <span class="t-3003-c">
            {" "} grows larger with {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:612:13
            </span>
          </span>
          <NoBreak>
            <Math>
              $\theta$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:612:40
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            In particular, there's only one occasion
            <span class="t-3003">
              ./content/bt3/bt3.wly:615:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            on which {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:616:5
            </span>
          </span>
          <Math>
            $c^2$
          </Math>
          <span class="t-3003-c">
            {" "} can equal {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:616:19
            </span>
          </span>
          <NoBreak>
            <Math>
              $a^2+b^2$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:616:39
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} and
            <span class="t-3003">
              ./content/bt3/bt3.wly:616:39
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            we know one such occasion, namely
            <span class="t-3003">
              ./content/bt3/bt3.wly:617:5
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
                ./content/bt3/bt3.wly:618:22
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} Thus
            <span class="t-3003">
              ./content/bt3/bt3.wly:618:22
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplay>
          <span class="t-3003-c">
            if {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:620:7
            </span>
          </span>
          <Math>
            $c^2=a^2+b^2$
          </Math>
          <span class="t-3003-c">
            {" "} then {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:620:23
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
              ./content/bt3/bt3.wly:622:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              converse
              <span class="t-3003">
                ./content/bt3/bt3.wly:622:19
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            {" "} of the Pythagorean
            <span class="t-3003">
              ./content/bt3/bt3.wly:622:28
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            Theorem. (Whereas
            <span class="t-3003">
              ./content/bt3/bt3.wly:623:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplay>
          <span class="t-3003-c">
            if {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:625:7
            </span>
          </span>
          <Math>
            $\theta=90^\circ$
          </Math>
          <span class="t-3003-c">
            {" "} then {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:625:27
            </span>
          </span>
          <Math>
            $c^2=a^2+b^2$
          </Math>
        </CentralDisplay>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            is the {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:627:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              original
              <span class="t-3003">
                ./content/bt3/bt3.wly:627:13
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            {" "} Pythagorean Theorem.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:627:22
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            Actually, {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:628:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            we've just obtained the entire
            <span class="t-3003">
              ./content/bt3/bt3.wly:630:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplay>
          <Math>
            $\,$
          </Math>
          <i>
            <span class="t-3003-c">
              Tripartite Classification™
              <span class="t-3003">
                ./content/bt3/bt3.wly:632:12
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            :
            <span class="t-3003">
              ./content/bt3/bt3.wly:632:39
            </span>
          </span>
        </CentralDisplay>
        <Boxed>
          <MathBlock>
            $$
            \begin&#123;aligned&#125;
            c^2 &amp;&lt; a^2+b^2 &amp; \iff &amp; \theta &lt; 90^\circ \\
            c^2 &amp;= a^2+b^2 &amp; \iff &amp; \theta = 90^\circ \\
            c^2 &amp;&gt; a^2+b^2 &amp; \iff &amp; \theta &gt; 90^\circ.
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
                ./content/bt3/bt3.wly:643:5
              </span>
            </span>
            <Math>
              $\iff$
            </Math>
            <span class="t-3003-c">
              ”
              <span class="t-3003">
                ./content/bt3/bt3.wly:643:13
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} means “if and only if”), that also
            <span class="t-3003">
              ./content/bt3/bt3.wly:643:13
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            holds if {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:644:5
            </span>
          </span>
          <Math>
            $a = 0$
          </Math>
          <span class="t-3003-c">
            {" "} or {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:644:21
            </span>
          </span>
          <NoBreak>
            <Math>
              $b = 0$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:644:32
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} or both.
            <span class="t-3003">
              ./content/bt3/bt3.wly:644:32
            </span>
          </span>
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
              Since
              <span class="t-3003">
                ./content/bt3/bt3.wly:695:9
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
              a triangle with side lengths {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:701:9
              </span>
            </span>
            <NoBreak>
              <Math>
                $3$
              </Math>
              <span class="t-3003-c">
                ,
                <span class="t-3003">
                  ./content/bt3/bt3.wly:701:41
                </span>
              </span>
            </NoBreak>
            <span class="t-3003-c">
              {" "} {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:701:41
              </span>
            </span>
            <NoBreak>
              <Math>
                $4$
              </Math>
              <span class="t-3003-c">
                ,
                <span class="t-3003">
                  ./content/bt3/bt3.wly:701:46
                </span>
              </span>
            </NoBreak>
            {" "}{" "}
            {" "}
            {" "}
            <span class="t-3003-c">
              and {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:702:9
              </span>
            </span>
            <Math>
              $5$
            </Math>
            <span class="t-3003-c">
              {" "} is a right triangle.
              <span class="t-3003">
                ./content/bt3/bt3.wly:702:16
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
              Is the triangle below a right triangle?
              <span class="t-3003">
                ./content/bt3/bt3.wly:714:9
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
                ./content/bt3/bt3.wly:721:9
              </span>
            </span>
            <NoBreak>
              <Math>
                $1$
              </Math>
              <span class="t-3003-c">
                .)
                <span class="t-3003">
                  ./content/bt3/bt3.wly:721:36
                </span>
              </span>
            </NoBreak>
          </OuterP>
          <OuterP class="indent-10">
            <span class="t-3003-c">
              Well, each side of the triangle is
              <span class="t-3003">
                ./content/bt3/bt3.wly:723:9
              </span>
            </span>
            {" "}
            {" "}
            <span class="t-3003-c">
              the diagonal of a square of side {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:724:9
              </span>
            </span>
            <NoBreak>
              <Math>
                $1$
              </Math>
              <span class="t-3003-c">
                ,
                <span class="t-3003">
                  ./content/bt3/bt3.wly:724:45
                </span>
              </span>
            </NoBreak>
            {" "}{" "}
            {" "}
            {" "}
            <span class="t-3003-c">
              so each has length {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:725:9
              </span>
            </span>
            <NoBreak>
              <Math>
                $\sqrt&#123;2&#125;$
              </Math>
              <span class="t-3003-c">
                .
                <span class="t-3003">
                  ./content/bt3/bt3.wly:725:38
                </span>
              </span>
            </NoBreak>
            <span class="t-3003-c">
              {" "} Thus
              <span class="t-3003">
                ./content/bt3/bt3.wly:725:38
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
                ./content/bt3/bt3.wly:731:9
              </span>
            </span>
            <NoBreak>
              <Math>
                $c$
              </Math>
              <span class="t-3003-c">
                .
                <span class="t-3003">
                  ./content/bt3/bt3.wly:731:35
                </span>
              </span>
            </NoBreak>
            <span class="t-3003-c">
              {" "} All three
              <span class="t-3003">
                ./content/bt3/bt3.wly:731:35
              </span>
            </span>
            {" "}
            {" "}
            <span class="t-3003-c">
              angles are {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:732:9
              </span>
            </span>
            <NoBreak>
              <Math>
                $&lt;90^\circ$
              </Math>
              <span class="t-3003-c">
                .
                <span class="t-3003">
                  ./content/bt3/bt3.wly:732:31
                </span>
              </span>
            </NoBreak>
          </OuterP>
          <OuterP class="indent-10">
            <span class="t-3003-c">
              (Or, having noticed that the three
              <span class="t-3003">
                ./content/bt3/bt3.wly:734:9
              </span>
            </span>
            {" "}
            {" "}
            <span class="t-3003-c">
              sides are equal, we could have divided
              <span class="t-3003">
                ./content/bt3/bt3.wly:735:9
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
                ./content/bt3/bt3.wly:736:20
              </span>
            </span>
            <NoBreak>
              <Math>
                $3$
              </Math>
              <span class="t-3003-c">
                .)
                <span class="t-3003">
                  ./content/bt3/bt3.wly:736:27
                </span>
              </span>
            </NoBreak>
          </OuterP>
        </Example>
      </Section>
    </>}
    {visibleRestSections() > 5 && <>
      <Pause />
      <Section id="section-7">
        <OuterP>
          <b>
            <span class="t-3003-c">
              The distance formula in the plane.
              <span class="t-3003">
                ./content/bt3/bt3.wly:740:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            What is the distance {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:741:5
            </span>
          </span>
          <Math>
            $\overline&#123;PQ&#125;$
          </Math>
          <span class="t-3003-c">
            {" "} from
            <span class="t-3003">
              ./content/bt3/bt3.wly:741:41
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
              ./content/bt3/bt3.wly:742:18
            </span>
          </span>
          <NoBreak>
            <Math>
              $Q=(x_2,y_2)$
            </Math>
            <span class="t-3003-c">
              ?
              <span class="t-3003">
                ./content/bt3/bt3.wly:742:35
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/two_coordinates.svg"
          local_url="./reader/public/tmp-images/two_coordinates.svg"
          intrinsicWidth={373}
          intrinsicHeight={230}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            In our picture,
            <span class="t-3003">
              ./content/bt3/bt3.wly:747:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          x_2 - x_1
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            is negative, {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:753:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            but
            <span class="t-3003">
              ./content/bt3/bt3.wly:754:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          (x_2 - x_1)^2
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            is still the square of the length
            <span class="t-3003">
              ./content/bt3/bt3.wly:760:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            of the leg [minus times minus is plus].
            <span class="t-3003">
              ./content/bt3/bt3.wly:761:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            Reasoning similarly for the vertical
            <span class="t-3003">
              ./content/bt3/bt3.wly:762:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            leg, we find
            <span class="t-3003">
              ./content/bt3/bt3.wly:763:5
            </span>
          </span>
        </OuterP>
        <Boxed>
          <MathBlock>
            $$
            \overline&#123;PQ&#125;=\sqrt&#123;(x_2-x_1)^2+(y_2-y_1)^2&#125;
            $$
            <MathJaxSvgExportTooltip />
          </MathBlock>
        </Boxed>
        <OuterP>
          <span class="t-3003-c">
            no matter which of {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:770:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $x_2 - x_1$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:770:35
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:770:35
            </span>
          </span>
          <Math>
            $y_2 - y_1$
          </Math>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            is positive or negative, i.e., no
            <span class="t-3003">
              ./content/bt3/bt3.wly:771:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            matter which side of {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:772:5
            </span>
          </span>
          <Math>
            $Q$
          </Math>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:772:29
            </span>
          </span>
          <Math>
            $P$
          </Math>
          <span class="t-3003-c">
            {" "} is on, or
            <span class="t-3003">
              ./content/bt3/bt3.wly:772:33
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            vice-versa.
            <span class="t-3003">
              ./content/bt3/bt3.wly:773:5
            </span>
          </span>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            We call this the
            <span class="t-3003">
              ./content/bt3/bt3.wly:775:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          <span class="t-3003-c">
            distance formula in the Cartesian plane
            <span class="t-3003">
              ./content/bt3/bt3.wly:777:7
            </span>
          </span>
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            or
            <span class="t-3003">
              ./content/bt3/bt3.wly:779:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          <span class="t-3003-c">
            distance formula
            <span class="t-3003">
              ./content/bt3/bt3.wly:781:7
            </span>
          </span>
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            for short.
            <span class="t-3003">
              ./content/bt3/bt3.wly:783:5
            </span>
          </span>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 6 && <>
      <Pause />
      <Section id="section-8">
        <OuterP>
          <b>
            <span class="t-3003-c">
              The distance formula in {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:832:6
              </span>
            </span>
            <Math>
              $3$
            </Math>
            <span class="t-3003-c">
              {" "} dimensions.
              <span class="t-3003">
                ./content/bt3/bt3.wly:832:33
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            To compute the distance from {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:833:5
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <Math>
            $P = (x_1,y_1,z_1)$
          </Math>
          <span class="t-3003-c">
            {" "} to  {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:834:24
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <Math>
            $Q = (x_2,y_2,z_2)$
          </Math>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            in {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:836:5
            </span>
          </span>
          <Math>
            $3$
          </Math>
          <span class="t-3003-c">
            {" "} dimensions
            <span class="t-3003">
              ./content/bt3/bt3.wly:836:11
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            we draw a similar picture; in this specific picture, {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:837:5
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <NoBreak>
            <Math>
              $z_2 &gt; z_1$
            </Math>
            <span class="t-3003-c">
              :
              <span class="t-3003">
                ./content/bt3/bt3.wly:838:16
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/elevator_v2.svg"
          local_url="./reader/public/tmp-images/elevator_v2.svg"
          intrinsicWidth={393}
          intrinsicHeight={249}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            By the Pythagorean Theorem,
            <span class="t-3003">
              ./content/bt3/bt3.wly:880:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \overline&#123;PQ&#125;^2 = \overline&#123;PR&#125;^2+(z_2-z_1)^2
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            regardless if {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:886:5
            </span>
          </span>
          <Math>
            $z_2 &gt; z_1$
          </Math>
          <span class="t-3003-c">
            {" "} or {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:886:30
            </span>
          </span>
          <NoBreak>
            <Math>
              $z_2 &lt; z_1$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:886:45
              </span>
            </span>
          </NoBreak>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            (Or {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:887:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $z_2 = z_1$
            </Math>
            <span class="t-3003-c">
              .)
              <span class="t-3003">
                ./content/bt3/bt3.wly:887:20
              </span>
            </span>
          </NoBreak>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            But {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:888:5
            </span>
          </span>
          <Math>
            $\overline&#123;PR&#125;^2$
          </Math>
          <span class="t-3003-c">
            {" "} is precisely the thing
            <span class="t-3003">
              ./content/bt3/bt3.wly:888:26
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            we just took the square root of in the
            <span class="t-3003">
              ./content/bt3/bt3.wly:889:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            preceding section!! So
            <span class="t-3003">
              ./content/bt3/bt3.wly:890:5
            </span>
          </span>
        </OuterP>
        <Boxed>
          <MathBlock>
            $$
            \overline&#123;PQ&#125;=\sqrt&#123;(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2&#125;
            $$
            <MathJaxSvgExportTooltip />
          </MathBlock>
        </Boxed>
        <OuterP>
          <span class="t-3003-c">
            which is {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:897:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            the distance formula for {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:898:5
            </span>
          </span>
          <Math>
            $3$
          </Math>
          <span class="t-3003-c">
            {" "} dimensions.
            <span class="t-3003">
              ./content/bt3/bt3.wly:898:33
            </span>
          </span>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 7 && <>
      <Pause />
      <Section id="section-9">
        <OuterP>
          <b>
            <span class="t-3003-c">
              The distance formula in {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:902:6
              </span>
            </span>
            <Math>
              $n$
            </Math>
            <span class="t-3003-c">
              {" "} dimensions.
              <span class="t-3003">
                ./content/bt3/bt3.wly:902:33
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            Let
            <span class="t-3003">
              ./content/bt3/bt3.wly:904:5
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
              ./content/bt3/bt3.wly:910:5
            </span>
          </span>
          <Math>
            $\rr^n$
          </Math>
          <span class="t-3003-c">
            {" "} (i.e., two lists of
            <span class="t-3003">
              ./content/bt3/bt3.wly:910:29
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <Math>
            $n$
          </Math>
          <span class="t-3003-c">
            {" "} real numbers apiece). Then we define
            <span class="t-3003">
              ./content/bt3/bt3.wly:911:8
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
            or, in so-called {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:918:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              sigma notation
              <span class="t-3003">
                ./content/bt3/bt3.wly:918:23
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            ,
            <span class="t-3003">
              ./content/bt3/bt3.wly:918:38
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
            Where {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:924:5
            </span>
          </span>
          <NoBreak>
            <span class="t-3003-c">
              “
              <span class="t-3003">
                ./content/bt3/bt3.wly:924:5
              </span>
            </span>
            <Math>
              $\sum_&#123;i=1&#125;^n \ldots$
            </Math>
            <span class="t-3003-c">
              ”
              <span class="t-3003">
                ./content/bt3/bt3.wly:924:33
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} means
            <span class="t-3003">
              ./content/bt3/bt3.wly:924:33
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            “take the sum from {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:925:5
            </span>
          </span>
          <Math>
            $i = 1$
          </Math>
          <span class="t-3003-c">
            {" "} to up to {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:925:31
            </span>
          </span>
          <Math>
            $i = n$
          </Math>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            of ...”.
            <span class="t-3003">
              ./content/bt3/bt3.wly:926:5
            </span>
          </span>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            As stated, this is a
            <span class="t-3003">
              ./content/bt3/bt3.wly:932:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          <span class="t-3003-c">
            definition
            <span class="t-3003">
              ./content/bt3/bt3.wly:934:7
            </span>
          </span>
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            for {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:936:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $n \geq 4$
            </Math>
            <span class="t-3003-c">
              :
              <span class="t-3003">
                ./content/bt3/bt3.wly:936:19
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} there is no geometry to look
            <span class="t-3003">
              ./content/bt3/bt3.wly:936:19
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            at and argue about!
            <span class="t-3003">
              ./content/bt3/bt3.wly:937:5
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
              Circle equations.
              <span class="t-3003">
                ./content/bt3/bt3.wly:969:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            What does
            <span class="t-3003">
              ./content/bt3/bt3.wly:970:5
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
              ./content/bt3/bt3.wly:976:5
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
              ./content/bt3/bt3.wly:981:5
            </span>
          </span>
          <Math>
            $(x,y)$
          </Math>
          <span class="t-3003-c">
            {" "} is at distance {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:981:26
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
              ./content/bt3/bt3.wly:982:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $(16,4)$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:982:18
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} I.e., it's the equation of
            <span class="t-3003">
              ./content/bt3/bt3.wly:982:18
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            a circle of center {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:983:5
            </span>
          </span>
          <Math>
            $(16,4)$
          </Math>
          <span class="t-3003-c">
            {" "} and radius {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:983:32
            </span>
          </span>
          <NoBreak>
            <Math>
              $11$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:983:48
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            More generally, the equation of the circle of
            <span class="t-3003">
              ./content/bt3/bt3.wly:985:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            center {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:986:5
            </span>
          </span>
          <Math>
            $(a,b)$
          </Math>
          <span class="t-3003-c">
            {" "} and radius {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:986:19
            </span>
          </span>
          <Math>
            $r$
          </Math>
          <span class="t-3003-c">
            {" "} is
            <span class="t-3003">
              ./content/bt3/bt3.wly:986:34
            </span>
          </span>
        </OuterP>
        <Boxed>
          <MathBlock>
            $$
            (x-a)^2+(y-b)^2=r^2
            $$
            <MathJaxSvgExportTooltip />
          </MathBlock>
        </Boxed>
        <OuterP>
          <span class="t-3003-c">
            for {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:993:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $r \geq 0$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:993:19
              </span>
            </span>
          </NoBreak>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 9 && <>
      <Pause />
      <Section id="section-11">
        <OuterP>
          <b>
            <span class="t-3003-c">
              The unit circle.
              <span class="t-3003">
                ./content/bt3/bt3.wly:1012:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            For the circle of radius {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1013:5
            </span>
          </span>
          <Math>
            $1$
          </Math>
          <span class="t-3003-c">
            {" "} centered at
            <span class="t-3003">
              ./content/bt3/bt3.wly:1013:33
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
                ./content/bt3/bt3.wly:1014:12
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} a.k.a. the {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1014:12
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              unit circle
              <span class="t-3003">
                ./content/bt3/bt3.wly:1014:26
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            , this gives
            <span class="t-3003">
              ./content/bt3/bt3.wly:1014:38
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
              ./content/bt3/bt3.wly:1020:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $y$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:1020:20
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
              ./content/bt3/bt3.wly:1026:5
            </span>
          </span>
          <NoBreak>
            <span class="t-3003-c">
              “
              <span class="t-3003">
                ./content/bt3/bt3.wly:1026:5
              </span>
            </span>
            <Math>
              $+$
            </Math>
            <span class="t-3003-c">
              ”
              <span class="t-3003">
                ./content/bt3/bt3.wly:1026:13
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} is the top half of the circle,
            <span class="t-3003">
              ./content/bt3/bt3.wly:1026:13
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            the {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1027:5
            </span>
          </span>
          <NoBreak>
            <span class="t-3003-c">
              “
              <span class="t-3003">
                ./content/bt3/bt3.wly:1027:5
              </span>
            </span>
            <Math>
              $-$
            </Math>
            <span class="t-3003-c">
              ”
              <span class="t-3003">
                ./content/bt3/bt3.wly:1027:13
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} is the bottom half:
            <span class="t-3003">
              ./content/bt3/bt3.wly:1027:13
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
              ./content/bt3/bt3.wly:1032:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $-1\leq x\leq 1$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:1032:26
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} Both parties claim
            <span class="t-3003">
              ./content/bt3/bt3.wly:1032:26
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            the two endpoints.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:1033:5
            </span>
          </span>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            Solving for {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1035:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $x$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:1035:20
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
              ./content/bt3/bt3.wly:1041:5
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
      </Section>
    </>}
    {visibleRestSections() > 10 && <>
      <Pause />
      <Section id="section-12">
        <OuterP>
          <b>
            <span class="t-3003-c">
              Vectors.
              <span class="t-3003">
                ./content/bt3/bt3.wly:1069:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            A {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1070:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              vector
              <span class="t-3003">
                ./content/bt3/bt3.wly:1070:8
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            {" "} is a point. E.g., the vector
            <span class="t-3003">
              ./content/bt3/bt3.wly:1070:15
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
              ./content/bt3/bt3.wly:1071:12
            </span>
          </span>
          <NoBreak>
            <Math>
              $(1,3)$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:1071:33
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            However we draw it as follows:
            <span class="t-3003">
              ./content/bt3/bt3.wly:1074:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/point_arrow.svg"
          local_url="./reader/public/tmp-images/point_arrow.svg"
          intrinsicWidth={250}
          intrinsicHeight={210}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            ...or as follows:
            <span class="t-3003">
              ./content/bt3/bt3.wly:1079:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/three_arrows.svg"
          local_url="./reader/public/tmp-images/three_arrows.svg"
          intrinsicWidth={400}
          intrinsicHeight={240}
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            (All four arrows are the vector {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1084:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $(1,3)$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:1084:44
              </span>
            </span>
          </NoBreak>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            The vector has no opinion of where you
            <span class="t-3003">
              ./content/bt3/bt3.wly:1085:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            start. You go {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1086:5
            </span>
          </span>
          <Math>
            $1$
          </Math>
          <span class="t-3003-c">
            {" "} to the right, {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1086:22
            </span>
          </span>
          <Math>
            $3$
          </Math>
          <span class="t-3003-c">
            {" "} up.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:1086:40
            </span>
          </span>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            To advertise that a point {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1088:5
            </span>
          </span>
          <Math>
            $x$
          </Math>
          <span class="t-3003-c">
            {" "} is being
            <span class="t-3003">
              ./content/bt3/bt3.wly:1088:34
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            thought of as a vector we sometimes put
            <span class="t-3003">
              ./content/bt3/bt3.wly:1089:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            a little arrow on top of it, as in {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1090:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $\pvx$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:1090:46
              </span>
            </span>
          </NoBreak>
        </OuterP>
      </Section>
    </>}
    {visibleRestSections() > 11 && <>
      <Pause />
      <Section id="section-13">
        <OuterP>
          <b>
            <span class="t-3003-c">
              Length (“norm”) of a vector.
              <span class="t-3003">
                ./content/bt3/bt3.wly:1094:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            The length of {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1095:5
            </span>
          </span>
          <Math>
            $(1,3)$
          </Math>
          <span class="t-3003-c">
            {" "} is
            <span class="t-3003">
              ./content/bt3/bt3.wly:1095:26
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
              ./content/bt3/bt3.wly:1101:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            (Any one of the four.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:1102:5
            </span>
          </span>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            The length of a vector {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1104:5
            </span>
          </span>
          <Math>
            $\pvx$
          </Math>
          <span class="t-3003-c">
            {" "} is written {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1104:34
            </span>
          </span>
          <NoBreak>
            <Math>
              $\Vert\pvx\Vert$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:1104:62
              </span>
            </span>
          </NoBreak>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            Thus for {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1106:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $\pvx=(x_1,\ldots,x_n)$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:1106:37
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \Vert\pvx\Vert=\sqrt&#123;x_1^2+\ldots+x_n^2&#125;
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            by the distance formula, the other point
            <span class="t-3003">
              ./content/bt3/bt3.wly:1112:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            being {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1113:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $(0,\ldots,0)$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:1113:25
              </span>
            </span>
          </NoBreak>
        </OuterP>
        <Pause />
        <OuterP>
          <i>
            <span class="t-3003-c">
              Vocabulary.
              <span class="t-3003">
                ./content/bt3/bt3.wly:1117:6
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            {" "} The length of a vector is also
            <span class="t-3003">
              ./content/bt3/bt3.wly:1117:18
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            called its {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1118:5
            </span>
          </span>
          <i>
            <span class="t-3003-c">
              norm
              <span class="t-3003">
                ./content/bt3/bt3.wly:1118:17
              </span>
            </span>
          </i>
          <span class="t-3003-c">
            .
            <span class="t-3003">
              ./content/bt3/bt3.wly:1118:22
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
              Orthogonality of vectors.
              <span class="t-3003">
                ./content/bt3/bt3.wly:1195:6
              </span>
            </span>
          </b>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            Are the vectors {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1196:5
            </span>
          </span>
          <Math>
            $\pvu = (5,5,4)$
          </Math>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            and {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1197:5
            </span>
          </span>
          <Math>
            $\pvv = (5,-4,-1)$
          </Math>
          <span class="t-3003-c">
            {" "} below orthogonal?
            <span class="t-3003">
              ./content/bt3/bt3.wly:1197:27
            </span>
          </span>
        </OuterP>
        <Pause />
        <Image
          src="/tmp-images/hey.svg"
          local_url="./reader/public/tmp-images/hey.svg"
        />
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            (Tell you later.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:1204:5
            </span>
          </span>
        </OuterP>
        <OuterP class="indent-10">
          <span class="t-3003-c">
            In perfect generality, {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1206:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            we can tell if two {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1207:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $n$
            </Math>
            <span class="t-3003-c">
              -dimensional
              <span class="t-3003">
                ./content/bt3/bt3.wly:1207:27
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} vectors
            <span class="t-3003">
              ./content/bt3/bt3.wly:1207:27
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \,\pvx=(x_1,\ldots,x_n),
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <MathBlock>
          $$
          \vec&#123;y&#125;=(y_1,\ldots,y_n)
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            are orthogonal
            <span class="t-3003">
              ./content/bt3/bt3.wly:1221:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            by applying the converse of the Pythagorean
            <span class="t-3003">
              ./content/bt3/bt3.wly:1222:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            Theorem. Use the triangle {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1223:5
            </span>
          </span>
          <Math>
            $OPQ$
          </Math>
          <span class="t-3003-c">
            {" "} with
            <span class="t-3003">
              ./content/bt3/bt3.wly:1223:36
            </span>
          </span>
          {" "}
          {" "}
          {" "}{" "}
          <NoBreak>
            <Math>
              $P = \vx$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:1225:14
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1225:14
            </span>
          </span>
          <NoBreak>
            <Math>
              $Q = \vy$
            </Math>
            <span class="t-3003-c">
              :
              <span class="t-3003">
                ./content/bt3/bt3.wly:1225:25
              </span>
            </span>
          </NoBreak>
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
            By the converse,
            <span class="t-3003">
              ./content/bt3/bt3.wly:1230:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            the triangle has a right angle at {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1231:5
            </span>
          </span>
          <Math>
            $O$
          </Math>
          <span class="t-3003-c">
            {" "} if and only if
            <span class="t-3003">
              ./content/bt3/bt3.wly:1231:42
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \overline&#123;PQ&#125;^2 = \overline&#123;OP&#125;^2 + \overline&#123;OQ&#125;^2
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            and
            <span class="t-3003">
              ./content/bt3/bt3.wly:1238:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \overline&#123;OP&#125;^2 = \norm&#123;\pvx&#125;^2 = \sum_&#123;i=1&#125;^n x_i^2
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <MathBlock>
          $$
          \overline&#123;OQ&#125;^2 = \norm&#123;\pvy&#125;^2 = \sum_&#123;i=1&#125;^n y_i^2
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            and
            <span class="t-3003">
              ./content/bt3/bt3.wly:1247:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \overline&#123;PQ&#125;^2 = \sum_&#123;i=1&#125;^n (x_i - y_i)^2
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            by the distance formula, {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1253:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            so the triangle has a right angle at {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1254:5
            </span>
          </span>
          <Math>
            $0$
          </Math>
          <span class="t-3003-c">
            {" "} if and only if
            <span class="t-3003">
              ./content/bt3/bt3.wly:1254:45
            </span>
          </span>
        </OuterP>
        <Pause />
        <MathBlock>
          $$
          \sum_&#123;i=1&#125;^n x_i^2 + \sum_&#123;i=1&#125;^n y_i^2 = \sum_&#123;i=1&#125;^n (x_i - y_i)^2
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            in terms of the coordinates. {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1263:5
            </span>
          </span>
          {" "}
          {" "}
          <span class="t-3003-c">
            But
            <span class="t-3003">
              ./content/bt3/bt3.wly:1264:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplay>
          <span class="t-3003-c">
            THIS SIMPLIFIES TO
            <span class="t-3003">
              ./content/bt3/bt3.wly:1266:7
            </span>
          </span>
        </CentralDisplay>
        <Pause />
        <MathBlock>
          $$
          0 = -2 \sum_&#123;i=1&#125;^n x_iy_i
          $$
          <MathJaxSvgExportTooltip />
        </MathBlock>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            by algebra; or—FINAL FORM—if and only if
            <span class="t-3003">
              ./content/bt3/bt3.wly:1274:5
            </span>
          </span>
        </OuterP>
        <Boxed>
          <MathBlock>
            $$
            \sum_&#123;i=1&#125;^n x_iy_i = 0
            $$
            <MathJaxSvgExportTooltip />
          </MathBlock>
        </Boxed>
        <OuterP>
          <span class="t-3003-c">
            by dividing by {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1283:5
            </span>
          </span>
          <NoBreak>
            <Math>
              $-2$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:1283:24
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} Thus
            <span class="t-3003">
              ./content/bt3/bt3.wly:1283:24
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          <span class="t-3003-c">
            vectors {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1285:7
            </span>
          </span>
          <NoBreak>
            <Math>
              $\pvx$
            </Math>
            <span class="t-3003-c">
              ,
              <span class="t-3003">
                ./content/bt3/bt3.wly:1285:21
              </span>
            </span>
          </NoBreak>
          <span class="t-3003-c">
            {" "} {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1285:21
            </span>
          </span>
          <Math>
            $\pvy$
          </Math>
          <span class="t-3003-c">
            {" "} are orthogonal
            <span class="t-3003">
              ./content/bt3/bt3.wly:1285:29
            </span>
          </span>
          <br />
          <span class="t-3003-c">
            if and only if their dot product is 0
            <span class="t-3003">
              ./content/bt3/bt3.wly:1287:5
            </span>
          </span>
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            because, indeed, {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1289:5
            </span>
          </span>
          <Math>
            $x_1y_1 + \ldots + x_ny_n = \sum_&#123;i=1&#125;^n$
          </Math>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            is called the
            <span class="t-3003">
              ./content/bt3/bt3.wly:1290:5
            </span>
          </span>
        </OuterP>
        <Pause />
        <CentralDisplayItalic>
          <span class="t-3003-c">
            dot product
            <span class="t-3003">
              ./content/bt3/bt3.wly:1292:7
            </span>
          </span>
        </CentralDisplayItalic>
        <Pause />
        <OuterP>
          <span class="t-3003-c">
            of {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1294:5
            </span>
          </span>
          <Math>
            $\pvx = (x_1, \ldots, x_n)$
          </Math>
          <span class="t-3003-c">
            {" "} and {" "}
            <span class="t-3003">
              ./content/bt3/bt3.wly:1294:35
            </span>
          </span>
          <NoBreak>
            <Math>
              $\pvy = (y_1, \ldots, y_n)$
            </Math>
            <span class="t-3003-c">
              .
              <span class="t-3003">
                ./content/bt3/bt3.wly:1294:67
              </span>
            </span>
          </NoBreak>
          {" "}{" "}
          {" "}
          {" "}
          <span class="t-3003-c">
            (Just a piece of terminology.)
            <span class="t-3003">
              ./content/bt3/bt3.wly:1295:5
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
              The dot product of {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:1298:9
              </span>
            </span>
            {" "}
            {" "}
            {" "}{" "}
            <NoBreak>
              <Math>
                $\pvu = (5,5,4)$
              </Math>
              <span class="t-3003-c">
                ,
                <span class="t-3003">
                  ./content/bt3/bt3.wly:1300:25
                </span>
              </span>
            </NoBreak>
            <span class="t-3003-c">
              {" "} {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:1300:25
              </span>
            </span>
            <Math>
              $\pvv = (5,-4,-1)$
            </Math>
            <span class="t-3003-c">
              {" "} {" "}
              <span class="t-3003">
                ./content/bt3/bt3.wly:1300:45
              </span>
            </span>
            {" "}
            {" "}
            <span class="t-3003-c">
              is
              <span class="t-3003">
                ./content/bt3/bt3.wly:1302:9
              </span>
            </span>
          </OuterP>
          <Pause />
          <MathBlock>
            $$
            20 - 16 - 4 = 1 \ne 0
            $$
            <MathJaxSvgExportTooltip />
          </MathBlock>
          <Pause />
          <OuterP>
            <span class="t-3003-c">
              so these vectors
              <span class="t-3003">
                ./content/bt3/bt3.wly:1308:9
              </span>
            </span>
          </OuterP>
        </Example>
      </Section>
    </>}
  </>;
};