import "./CallButton.css";
import call from "../assets/call.png"; // 👈 apni image ka exact naam rakho

const CallButton = () => {
  return (
    <a
      href="tel:8353927400"
      className="call-button"
      aria-label="Call Us"
    >
      <img src={call} alt="Call" />
    </a>
  );
};

export default CallButton;
