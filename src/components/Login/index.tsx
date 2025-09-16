import { type ChangeEvent, Fragment, useState } from "react";
import "./index.scss";
import type { IUserData } from "../../interfaces";
import { formInputList } from "../../data";

type TProps = {
  setStatus: React.Dispatch<React.SetStateAction<boolean>>;
  userData: IUserData;
  setUserDate: (user: IUserData) => void;
};

const Login = ({ setStatus, userData, setUserDate }: TProps) => {
  // const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");
  const [inputArr,setInputArr] = useState(formInputList);

  const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const { value, id } = e.target;
    setUserDate({
      ...userData,
      [id]: value,
    });
    console.log(value);
  };

  const renderFormInputList = formInputList.map((input,index) => (
  <Fragment key={input.id}>
    <label className="login-form__label" htmlFor={input.htmlFor}>
      {input.label}
    </label>

    <div className="login-form__field">
      <input
        type={input.type}
        id={input.id}
        value={userData[input.id]}
        onChange={onChangeHandler}
        className="login-form__input"
        placeholder={input.placeholder}
        required
        autoComplete={input.autoComplete}
      />
      <button onClick={()=>{
      const newArr = inputArr.filter(item => item.id !== input.id);
      setInputArr(newArr);
      console.log(newArr);
        console.log(`Remove this input: ${input.label} ${index}`);
      }} type="button" className="login-form__delete">
        ❌ {index}
      </button>
    </div>
  </Fragment>
));


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Email:", userData.email);
    console.log("Password:", userData.password);
    setStatus(true);
  };

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2 className="login-form__title">Login</h2>

        {renderFormInputList}

        <button type="submit" className="login-form__button">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
