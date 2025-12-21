export default function PostComponent({ title, secondeTitle, content }) {
  return (
    <div className={"post"}>
      <div>
        <h3>{title}</h3>
        <h6>{secondeTitle} </h6>
      </div>
      <hr></hr>
      <div>
        <p>{content}</p>
      </div>
    </div>
  );
}
