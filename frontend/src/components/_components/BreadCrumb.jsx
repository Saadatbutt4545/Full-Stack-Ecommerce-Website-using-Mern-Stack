import React from "react";
import { Link } from "react-router-dom";

const BreadCrumb = ({ data }) => {
  return (
    <div className="flex h-[10vh] items-center text-sm font- mb-12">
      <h3>
        <Link to="/">HOME</Link> {" > "} <Link to="/">SHOP</Link> {" > "}{" "}
        <Link to={`/shop/${data.category}`}>{data.category}</Link> {" > "}{" "}
        {data.title}
      </h3>
    </div>
  );
};

export default BreadCrumb;
