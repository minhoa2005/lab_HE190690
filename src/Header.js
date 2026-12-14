import React from "react";
import { Button } from "react-bootstrap";

export default function Header() {
  return (
    <div className="d-flex justify-content-between bg-dark">
      <div className="container">
        <h2 className="text-white">Employee System</h2>
      </div>
      <div>
        <Button>Home Directory</Button>
        <Button>Create Employee</Button>
      </div>
    </div>
  );
}
