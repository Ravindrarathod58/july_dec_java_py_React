import { useEffect, useState, useReducer } from "react";
import TopicCard from "./TopicCard";
import ViewTopic from "./ViewTopic";
import { TopicReducer, initialState } from "../Reducers/TopicReducer";
function AdminDashboardComp() {
  const [isOpen, setIsOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(true);
  const [currentTopic, setCurrentTopic] = useState({});
  const [title, setTitle] = useState();
  const [description, setDescription] = useState();
  const [allTopics, setAllTopics] = useState([]);
  const [state, dispatch] = useReducer(TopicReducer, initialState);
  async function addTopic() {
    const payload = {
      title: title,
      description: description,
    };

    try {
      const res = await fetch("http://localhost:8080/topics/add", {
        method: "post",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      const d = res.json();
      if (res.ok) {
        setIsOpen(false);
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function getTopics() {
    try {
      const res = await fetch("http://localhost:8080/topics/getall");
      const data = await res.json();
      setAllTopics(data);
      dispatch({ type: "GETALL", payload: data });
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getTopics();
  }, [isOpen]);
  return (
    <div className="p-5 ">
      <h5>Admin Dashboard</h5>
      <div className="container">
        <button
          className="btn btn-outline-primary"
          onClick={() => setIsOpen(true)}
        >
          Create Topic
        </button>
      </div>
      <div
        style={{ minHeight: "500px" }}
        className="border border-warning d-flex justify-content-around align-items-start  flex-wrap"
      >
        {allTopics.map((topic) => (
          <TopicCard
            key={topic.id}
            topic={topic}
            isViewOpen={setIsViewOpen}
            currentTopic={setCurrentTopic}
          />
        ))}
      </div>

      {isOpen && (
        <div
          className="position-absolute border border-3 border-danger top-0 w-100 min-vh-100 d-flex justify-content-center align-items-center "
          style={{ left: 0, backdropFilter: "blur(5px)" }}
        >
          <div className="bg-white shadow-lg w-25 p-5 rounded-3">
            <div className="d-flex justify-content-between">
              <h5>Create Topic</h5>
              <button
                className="btn btn-outline-primary"
                onClick={() => setIsOpen(false)}
              >
                <span className="bi bi-x-lg "></span>
              </button>
            </div>
            <div className="d-flex flex-column w-100 mt-3">
              <label htmlFor="title">Title</label>
              <input
                type="text"
                className="form-control"
                placeholder="Add title"
                onChange={(e) => setTitle(e.target.value)}
                value={title}
              />
            </div>
            <div className="d-flex flex-column w-100 mt-3">
              <label htmlFor="description">Description</label>
              <textarea
                name=""
                id=""
                className="form-control"
                onChange={(e) => setDescription(e.target.value)}
                value={description}
              ></textarea>
            </div>
            <div className="d-flex flex-column w-100 mt-3">
              <button className="btn btn-outline-info" onClick={addTopic}>
                create topic
              </button>
            </div>
          </div>
        </div>
      )}

      {isViewOpen && (
        <ViewTopic topic={currentTopic} isViewOpen={setIsViewOpen} />
      )}
    </div>
  );
}

export default AdminDashboardComp;
