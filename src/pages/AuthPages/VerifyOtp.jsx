import React, { useState, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import EmailSvg from "../../components/Svg/EmailSvg";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import Cookies from "js-cookie";
import { useDispatch } from "react-redux";
import { setUserToken } from "../../redux/userTokenSlice";
import { setUser } from "../../redux/userSlice";

export default function VerifyOtp() {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputsRef = useRef([]);
  const navigate = useNavigate();

  // API calling
  const axiosPublic = useAxiosPublic();
  const dispatch = useDispatch();

  const location = useLocation();
  const email = location.state?.email;

  // handle otp input
  const handleChange = (e, index) => {
    const value = e.target.value.replace(/\D/, "");
    if (value) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (index < 3) {
        inputsRef.current[index + 1].focus();
      }
    }
  };

  // handle backspace key
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (otp[index] === "") {
        // if empty, go back to previous input
        if (index > 0) {
          inputsRef.current[index - 1].focus();
        }
      } else {
        // clear current input
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      }
    }
  };

  // handle paste otp
  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 4);

    if (!pasted) return;

    const newOtp = [...otp];

    pasted.split("").forEach((digit, i) => {
      newOtp[i] = digit;
      inputsRef.current[i].value = digit;
    });

    setOtp(newOtp);

    // Focus last filled input
    const focusIndex = Math.min(pasted.length, 3);
    inputsRef.current[focusIndex]?.focus();
  };

  // otp post method

  const { mutate: verifyOtp, isPending } = useMutation({
    mutationKey: ["verify-otp"],
    mutationFn: async (data) => {
      const res = await axiosPublic.post("/verify-otp-password", data);
      return res?.data;
    },
    onSuccess: (res) => {
      // console.log(res?.data?.token?.original?.access_token)

      const userData = res?.data?.user

      const accessToken = res?.data?.token?.original?.access_token;

      //  token save in cookies
      Cookies.set("accessToken", accessToken, {
        expires: 7,
        secure: true,
        sameSite: "strict",
      });

            // user data 
  Cookies.set("user", JSON.stringify(userData), {
    expires: 7,
    secure: true,
    sameSite: "strict",
  });

      dispatch(setUser(userData));
      dispatch(setUserToken(accessToken));
      toast.success(res?.message || "OTP Verified Successfully");
      navigate("/auth/verified-account");
    },
    onError: (err) => {
      // console.log(err?.response?.data?.message);
      toast.error(err?.response?.data?.message);
    },
  });

  // handle verify btn
  const handleVerify = () => {
    const otpValue = otp.join("");
    if (otpValue.length === 4) {
      const formData = {
        email: email,
        otp: otpValue,
      };
      verifyOtp(formData);
    } else {
      alert("Please enter all 4 digits of the OTP!");
    }
  };

  return (
    <div className="flex pt-10 min-h-[calc(100vh-86px)]  lg:min-h-[calc(100vh-125px)] justify-center w-full max-w-[550px] ">
      <div className="rounded-xl  text-center">
        <span className="flex justify-center md:mb-6">
          {" "}
          <EmailSvg />
        </span>
        <p className="font-bold text-3xl md:text-5xl border-b-3 pb-3 border-primary text-center mb-2 ">
          Please check your email!
        </p>
        <p className="text-gray-500 md:leading-8 text-center mb-8">
          We've emailed a 6-digit confirmation code to{" "}
          <span className="font-bold">{email}</span>, please enter the code in
          below box to verify your email.
        </p>

        <div className="flex justify-center gap-3 mb-6">
          {otp.map((digit, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              value={digit}
              ref={(el) => (inputsRef.current[index] = el)}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onPaste={handlePaste}
              className="w-16 h-16 text-center text-lg font-semibold border-gray-500 rounded focus:outline-none focus:ring-2 focus:ring-primary border"
            />
          ))}
        </div>

        {/* verify btn */}
        <button
          disabled={isPending}
          onClick={handleVerify}
          className={`inline-flex items-center justify-center w-full h-12 px-6 font-medium tracking-wide text-white transition duration-300 cursor-pointer rounded hover:bg-primary/90 shadow-md bg-primary  ${
            isPending ? "opacity-60 cursor-not-allowed" : " "
          }`}
        >
          {isPending ? "Verifying..." : "Verify mail"}
        </button>

        <p className="text-gray-500 mt-7 text-sm flex justify-center">
          Don’t have a code? <Link className="font-bold ml-1">Resend code</Link>
        </p>
      </div>
    </div>
  );
}
