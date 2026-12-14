import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { api } from "./App";
import Header from "./Header";

export default function Detail() {
  const { id } = useParams();
  const [emp, setEmp] = React.useState([]);
  const [depart, setDepart] = React.useState([]);
  const [workons, setWorkons] = React.useState([]);
  const [projects, setProjects] = React.useState([]);
  const [supervisor, setSupervisor] = React.useState([]);
  const getData = async () => {
    const dataEmp = await api.get(`/employees/${id}`);
    const dataDepart = await api.get("/departments");
    const dataworkon = await api.get("/workons");
    const dataPrj = await api.get("/projects");
    if (dataEmp?.data?.supervisorId === null) {
      setSupervisor(null);
    } else {
      const dataSupervisor = await api.get(
        `/employees/${dataEmp?.data?.supervisorId}`,
      );
      setSupervisor(dataSupervisor.data);
    }
    const data = dataworkon.data.map((w) => ({
      id: w.id,
      pro: dataPrj.data.find((p) => parseInt(p.id) === w.proId),
      empId: w.empId,
      workHours: w.workHours,
    }));
    setEmp(dataEmp.data);
    setDepart(dataDepart.data);
    setWorkons(data);
    setProjects(dataPrj.data);
  };
  useEffect(() => {
    getData();
  }, []);
  return (
    <div>
      <Header />
      <div className="container">
        <h1>
          Employee Detail: {emp?.empName?.lastName} {emp?.empName?.firstName}
        </h1>
        <div className="d-flex gap-5">
          <div>
            <p>Employee ID: {emp?.id}</p>
            <p>
              Full Name: {emp?.empName?.lastName} {emp?.empName?.firstName}
            </p>
            <p>Salary: {emp?.empSalary}</p>
          </div>
          <div>
            <p>Employee Birthdate: {emp?.empBirthdate}</p>
            <p>
              Department:{" "}
              {depart.find((d) => parseInt(d.id) === emp.depId)?.depName}
            </p>
            <p>
              Supervisor: {supervisor?.empName?.lastName}{" "}
              {supervisor?.empName?.firstName}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
