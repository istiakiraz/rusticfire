import { Link } from "react-router";
import React from "react";

export default function PrimaryBtn({
  text = "Join Now",
  href = null,
  className = "",
  icon = null,
  type = "button",
  isLoading = false,
  onClick = () => { },
}) {
  const commonClasses = `disabled:bg-primary/50 disabled:cursor-not-allowed bg-primary cursor-pointer place-content-center hover:bg-primary/90 duration-300 ease-in-out rounded lg:text-xl group flex items-center gap-2 lg:px-8 px-4 py-2 lg:py-3 ${className}`;

  if (href) {
    return (
      <Link to={href} className={commonClasses}>
        {text}
        {icon && (
          <span className="-rotate-90 group-hover:translate-x-1 duration-300 ease-in-out">
            {icon}
          </span>
        )}
      </Link>
    );
  }


  return (
    <button disabled={isLoading} type={type} onClick={onClick} className={commonClasses}>
      {text}
      {icon && (
        <span className="-rotate-90 group-hover:translate-x-1 duration-300 ease-in-out">
          {icon}
        </span>
      )}
    </button>
  );
}
