import { useState } from "react";

function TopicCard({ topic, isViewOpen, currentTopic, setDelete }) {
  return (
    <div
      style={{ minWidth: "200px", minHeight: "200px" }}
      className="shadow-lg rounded-4 p-4"
    >
      <p>{topic.title}</p>

      <p>{topic.description}</p>
      <div className="d-flex justify-content-around">
        <button
          className="btn btn-outline-info"
          onClick={() => {
            currentTopic(topic);
            isViewOpen(true);
          }}
        >
          View
        </button>
        <button
          className="btn btn-outline-danger"
          onClick={() => {
            currentTopic(topic);
            setDelete(true);
          }}
        >
          <span className="bi bi-trash"></span>
        </button>
        <button className="btn btn-outline-primary">
          <span className="bi bi-pencil"></span>
        </button>
      </div>
    </div>
  );
}

export default TopicCard;
