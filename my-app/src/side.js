import { Children } from "react";
import TagBtn from "./tagbtn";
export default function SideComponent() {
  const Button = [
    {
      id: 1,
      content: (
        <div>
          <p>qskdfljqmslkdfj</p>
        </div>
      ),
    },
    { id: 2, content: <p>newwww2</p> },
    {
      id: 3,
      content: (
        <div>
          <p>lkmqsjdflsdfj</p> <img src="qsdsd"></img>
        </div>
      ),
    },
  ];

  const buttonList = Button.map((btn) => {
    return <TagBtn key={btn.id}>{btn.content}</TagBtn>;
  });
  return (
    <aside className={"side"}>
      {/* <TagBtn>
        <p>newwww</p>
      </TagBtn>
      <TagBtn>
        <p>newwww</p>
        <img src="./public/logo512.png" alt="photooo"></img>
      </TagBtn>
      <br></br>
      <TagBtn>
        <p>newwww</p>

        <img src="./public/logo512.png" alt="photooo"></img>
      </TagBtn> */}
      {buttonList}
    </aside>
  );
}
