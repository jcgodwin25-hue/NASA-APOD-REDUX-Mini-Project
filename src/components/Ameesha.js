const Ameesha = () => (
  <div>
    <div className="container-fluid text-center">
      <h1>Welcome to here.</h1>
      <figure className="text-center">
        <blockquote className="blockquote">
          <p>as usual, check readme.md for more details.</p>
        </blockquote>
        <figcaption className="blockquote-footer">
          Jay
          <cite title="Source Title">. Coding Tutor</cite>
        </figcaption>
      </figure>
      <hr></hr>
      <img
        src="\ST CLASS LOGO.png"//we only use this length of URL because the photo is alreay in a public folder.
        className="img-fluid"
        alt="New Image University Logo"
      ></img>
      <p>
        Photo by <a href="/ST CLASS LOGO.png">Jeffrey</a> Via{" "}
        <a href="chatgpt.com">
          Chat helped me make this a while back!
        </a>
      </p>
      <hr></hr>
      {/* <p className="lead">
        This is a lead paragraph. It stands out from regular paragraphs.
      </p> */}
      {/* <hr></hr>
      <div className="row">
        <div className="col">Column</div>
        <div className="col">Column</div>
        <div className="col">Column</div>
      </div>
      <hr></hr> */}
      <p className="lead">The world is a round circle. Because the flat earth theory is pushing people over the edge.</p>
    </div>
  </div>
);

export default Ameesha;

