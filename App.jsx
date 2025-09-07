import React , { useRef, useState, useEffect } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { BrowserRouter, Routes, Route, Link, useNavigate, Outlet } from 'react-router-dom';
import './App.css'


// clock with a start and stop functionality
function App() {
   return (
     <div>
       <ErrorBoundary>
         <Card1 />
       </ErrorBoundary>
       <Card2 />
     </div>
   );
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Error caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            backgroundColor: "grey",
            padding: 20,
            borderRadius: 10,
            margin: 20,
          }}
        >
          Something went wrong.
        </div>
      );
    }

    return this.props.children;
  }
}

const BuggyComponent = () => {
  throw new Error("I crashed!");
};

function Card1() {

  throw new Error("Error while rendering");
  
  return (
    <div style={{backgroundColor : "grey", padding: 20, borderRadius : 10, margin: 20}}>
      Hi There
    </div>
  );
}function Card2() {
  return (
    <div style={{backgroundColor : "grey", padding: 20, borderRadius : 10, margin: 20}}>
      Hey man
    </div>
  );
}

function Todo({title, done}) {
  return <div>
    {title} - {done ? "Done!" : "Not Done!"}
  </div>
}

function Card({ children }) {
  return (
    <div style={{backgroundColor: "white", color: "black", borderRadius: 10, padding: 10, margin: 10}}>
      {children}
    </div>
  )
}

// const [currentCount, setCurrentCount] = useState(0);
// const timer = useRef();

// function StartClock() {
//   let val = setInterval(function () {
//     setCurrentCount((currentCount) => currentCount + 1);
//   }, 1000);
//   timer.current = val;
// }

// function StopClock() {
//   console.log(timer);
//   clearInterval(timer.current); // it will stop the timer(not change the timer value to 0
// }

// function restartClock() {
//   clearInterval(timer.current);
//   setCurrentCount(0);
// }

// return (
//   <div>
//     {currentCount}
//     <br />
//     <button onClick={StartClock}>Start</button>
//     <button onClick={StopClock}>Stop</button>
//     <button onClick={restartClock}>Restart</button>
//   </div>
// );


// function Layout(){
//   return (
//     <div style={{height: "100vh"}}>
//       <Header />
//      <div style={{height: "90vh"}}>
//       <Outlet />
//      </div>
//      footer | Contact Us
//     </div>
//   )
// }

// function Header(){
//   return (
//     <div>
//       <Link to={"/"}>Allen </Link>|
//       <Link to={"/neet/online-coaching-class11"}>Class 11 </Link>|
//       <Link to={"/neet/online-coaching-class12"}>Class 12 </Link>
//    </div>
//   )
// }

// function Landing(){
//   return <div>
//     Welcome to Allen
//   </div>
// }

// function Class11Program() {
//   return <div>NEET programs for class 11</div>;
// }

// function Class12Program() {
//   const navigate = useNavigate();
//   function redirectUser(){
//     navigate("/");
//   }
//   return <div>
//     NEET programs for class 12
//     <button onClick={redirectUser}>Go back to Landing Page</button>
//     </div>;
// }


// function ErrorPage() {
//   return <div>Sorry page not found</div>;
// }

export default App
