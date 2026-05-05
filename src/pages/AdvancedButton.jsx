import { useNavigate } from "react-router-dom";

const AdvancedButton = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      navigate("/advanced-class"); // user is logged in → go directly
    } else {
      navigate("/login"); // user not logged in → go to login page
    }
  };

  return (
    <button
      onClick={handleClick}
      className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
    >
      Advanced Class
    </button>
  );
};

export default AdvancedButton;
