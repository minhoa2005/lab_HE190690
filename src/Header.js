import React from "react";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  return (
    <div className="d-flex justify-content-between bg-dark">
      <div className="container">
        <h2 className="text-white">Employee System</h2>
      </div>
      <div>
        <Button onClick={() => navigate("/")}>Home Directory</Button>
        <Button>Create Employee</Button>
      </div>
    </div>
  );
}
