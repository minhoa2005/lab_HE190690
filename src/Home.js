import React, { useEffect, useState } from "react";
import { api } from "./App";
import Header from "./Header";
import {
  Button,
  FormCheck,
  FormControl,
  FormLabel,
  Table,
} from "react-bootstrap";
import { useNavigate, useSearchParams } from "react-router-dom";
import FormCheckInput from "react-bootstrap/esm/FormCheckInput";

export default function Home() {
  const [emp, setEmp] = useState([]);
  const [depart, setDepart] = useState([]);
  const [workons, setWorkons] = useState([]);
  const [projects, setProjects] = useState([]);
  const [checkbox, setCheckbox] = useState([]);
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const getData = async () => {
    const dataEmp = await api.get("/employees");
    const dataDepart = await api.get("/departments");
    const dataworkon = await api.get("/workons");
    const dataPrj = await api.get("/projects");
    const sorted = dataEmp.data.sort((a, b) => b.empSalary - a.empSalary);
    const data = dataworkon.data.map((w) => ({
      id: w.id,
      pro: dataPrj.data.find((p) => parseInt(p.id) === w.proId),
      empId: w.empId,
      workHours: w.workHours,
    }));
    console.log(data.filter((w) => parseInt(w.empId) === 2));
    setEmp(sorted);
    setDepart(dataDepart.data);
    setWorkons(data);
    setProjects(dataPrj.data);
  };

  const handleDelete = async (id) => {
    window.confirm("Are you sure you want to delete this employee?");
    await api.delete(`/employees/${id}`);
    getData();
  };

  const handleCheckbox = (id) => {
    const check = checkbox.includes(id);
    if (!check) {
      setCheckbox((p) => [...p, id]);
    } else {
      setCheckbox((p) => p.filter((a) => a !== id));
    }
  };
  const filtered = () => {
    const filter = emp.filter((item) => {
      // 1.1 Tìm kiếm keyword
      let matchesSearch = true;
      const normalizedKeyword = search.trim().toLowerCase();
      if (normalizedKeyword) {
        const itemVal = String(item.empName.firstName || "").toLowerCase();
        const itemValb = String(item.empName.lastName || "").toLowerCase();
        matchesSearch =
          itemVal.includes(normalizedKeyword) ||
          itemValb.includes(normalizedKeyword);
        // Nếu đề yêu cầu "starts with":
        // matchesSearch = itemVal.startsWith(normalizedKeyword);
      }

      let matchesTags = true;
      if (Array.isArray(checkbox) && checkbox.length > 0) {
        const itemTags = Array.isArray(item.depId)
          ? parseInt(item.depId)
          : [item.depId];
        // Item phải chứa ít nhất 1 trong số các tags đã chọn (OR logic):
        matchesTags = checkbox.some((tag) => itemTags.includes(parseInt(tag)));
        // Nếu đề thi yêu cầu phải chứa TẤT CẢ các tag đã chọn (AND logic):
        // matchesTags = selectedTags.every((tag) => itemTags.includes(tag));
      }

      return matchesSearch && matchesTags;
    });
    return filter;
  };
  useEffect(() => {
    getData();
  }, []);
  return (
    <div>
      <Header />
      <div className="d-flex">
        <div style={{ flex: 1 }} className="container">
          <h2>Department Filter</h2>
          {depart.map((d) => (
            <div className="d-flex gap-3">
              <FormCheck
                value={d.id}
                onChange={(e) => {
                  handleCheckbox(e.target.value);
                  setSearchParams({ dep: [...checkbox, e.target.value] });
                }}
              />
              <FormLabel>{d.depName}</FormLabel>
            </div>
          ))}
        </div>
        <div style={{ flex: 2 }} className="me-3">
          <h1>Employee Directory</h1>
          <FormControl
            placeholder="Search by Employee Name (e.g 'An', 'Tran')..."
            onChange={(e) => {
              setSearch(e.target.value);
              setSearchParams({ search: e.target.value });
            }}
          />
          <Table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Salary</th>
                <th>Department</th>
                <th>Dependents</th>
                <th>{`Participating Projects\n(Total Hours)`}</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {(filtered() || []).map((e) => (
                <tr>
                  <td>{e.id}</td>
                  <td>{`${e.empName.lastName} ${e.empName.firstName}`}</td>
                  <td>{e.empSalary} VND</td>
                  <td>
                    {depart.find((d) => parseInt(d.id) === e.depId)?.depName}
                  </td>
                  <td>{e.dependents.length}</td>
                  <td>
                    {workons
                      .filter((w) => parseInt(w.empId) === e.id)
                      .map((w) => (
                        <div>
                          {
                            projects.find((p) => parseInt(p.id) === w.pro.id)
                              ?.proName
                          }{" "}
                          ({w.workHours} hours)
                        </div>
                      ))}
                  </td>
                  <td>
                    <Button onClick={() => navigate(`/detail/${e.id}`)}>
                      Detail
                    </Button>
                    <Button>Edit</Button>
                    <Button onClick={() => handleDelete(e.id)}>Delete</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </div>
    </div>
  );
}
