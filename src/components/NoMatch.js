let simpleMessage = `OH MY GOD!!!`;
let simpleMessage2 = `THIS PAGE DOES NOT EXIST!!!`;
let simpleMessage3 = `NOOOOOOOOOOOOOOOOO!!!`;

const NoMatch = () => (
  <div className="text-center">
    <div>
      <h1>{simpleMessage}</h1>
      <h1>{simpleMessage2}</h1>
      <p>
        Go ahead, put any path of your choice, and you will get this, not found,
        page
      </p>
      <p>
        for example, http://localhost:3000/monkey or
        http://localhost:3000/boldshoot
      </p>
      <h1>{simpleMessage3}</h1>
    </div>
    <div>
      <hr></hr>
      <img
        src="\Frozen Tundra Lake.jpg"
        className="img-fluid"
        alt="Frozen Tundra Lake"
      ></img>
      <br></br>
      <p>
        Photo by <a href="\Forzen Tundra Lake">Jeffrey</a> Via{" "}
        <a href="My Local Laptop">
          My personal laptop
        </a>
      </p>
      <hr></hr>
    </div>
  </div>
);

export default NoMatch;

