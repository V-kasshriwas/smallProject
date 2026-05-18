import "./button.style.css";
const ButtonComponent = ({ children, onClick }) => {
  return (
    <>
      <button className="mybutton" onClick={onClick}>
        {children}
      </button>
    </>
  );
};

export default ButtonComponent;
