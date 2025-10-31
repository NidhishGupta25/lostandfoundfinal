import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Heroo.css";
import Carousel from "../components/Carousel";
import ItemForm from "../components/ItemForm";

export default function Hero() {
  const [showForm, setShowForm] = useState(false);
  const [username, setUsername] = useState("");

  // ✅ Load user info when Hero loads
  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    if (userInfo && userInfo.user) {
      setUsername(userInfo.user.fullname || userInfo.user.name || "");
    } else {
      setUsername("");
    }
  }, []);

  // ✅ Listen for login/logout updates from anywhere in the app
  useEffect(() => {
    const handleStorageChange = () => {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
      if (userInfo && userInfo.user) {
        setUsername(userInfo.user.fullname || userInfo.user.name || "");
      } else {
        setUsername("");
      }
    };

    // ✅ Custom event for logout/login in same tab
    const handleUserUpdate = () => handleStorageChange();

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("userInfoChanged", handleUserUpdate);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("userInfoChanged", handleUserUpdate);
    };
  }, []);

  return (
    <>
      <section className="hero-gradient">
        <div className="hero-container">
          {username && (
            <div className="hero-greeting-bar">
              <div className="hero-greeting-content">
                <h2 className="hero-greeting">
                  Welcome back, <span className="hero-name">{username}</span>{" "}
                  <span className="wave">👋</span>
                </h2>
              </div>
            </div>
          )}

          <h1 className="hero-heading">Lost Something on Campus?</h1>
          <p className="hero-subheading">
            Your campus community is here to help! Report lost items, browse
            found belongings, and reunite students with their stuff.
          </p>

          <div className="hero-actions">
            <Link to="/BrowseItems">
              <button className="hero-btn lost">I Lost Something</button>
            </Link>

            <button
              className="hero-btn found"
              onClick={() => {
                const userInfo = localStorage.getItem("userInfo");
                if (userInfo) setShowForm(true);
                else alert("Please sign in first to report an item.");
              }}
            >
              I Found Something
            </button>
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <div className="container">
          <h2 className="title">How It Works</h2>
          <p className="subtitle">
            Simple steps to reunite lost items with their owners
          </p>

          <div className="steps">
            <div className="step">
              <div className="circle">1</div>
              <h3>Report Item</h3>
              <p>
                Create a detailed listing with photos and description of your
                lost or found item.
              </p>
            </div>

            <div className="step">
              <div className="circle">2</div>
              <h3>Get Matched</h3>
              <p>
                Our system helps match lost items with found items based on
                descriptions and location.
              </p>
            </div>

            <div className="step">
              <div className="circle">3</div>
              <h3>Reunite</h3>
              <p>
                Connect with the other party to arrange pickup and reunite lost
                belongings with their owner.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Carousel />

      {showForm && (
        <ItemForm
          onCancel={() => setShowForm(false)}
          onSubmit={() => setShowForm(false)}
        />
      )}
    </>
  );
}
