import { useState } from "react";

function ViewTopic({ topic, isViewOpen }) {
  const [question, setQuestion] = useState();
  const [option1, setOption1] = useState();
  const [option2, setOption2] = useState();
  const [option3, setOption3] = useState();
  const [option4, setOption4] = useState();
  const [correctOption, setCorrectOption] = useState();
  const [status, setStatus] = useState();
  async function addQuestion() {
    const payload = {
      title: question,
      option1: option1,
      option2: option2,
      option3: option3,
      option4: option4,
      correctOption: correctOption,
      topicId: topic.id,
    };

    try {
      const res = await fetch("http://localhost:8080/questions/add", {
        method: "post",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      const d = await res.json();
      if (res.ok) {
        isViewOpen(false);
      }
      console.log(d);
    } catch (error) {
      console.log(error);
    }
  }

  function edit(question) {
    setStatus("Edit");
    setQuestion(question.title);
    setOption1(question.option1);
    setOption2(question.option2);
    setOption3(question.option3);
    setOption4(question.option4);
    setCorrectOption(question.correctOption);
  }

  return (
    <div
      className="position-absolute top-0 border border-danger w-100 d-flex justify-content-center align-align-items-center"
      style={{ left: 0, minHeight: "100vh", backdropFilter: "blur(3px)" }}
    >
      <div className="row w-75 justify-content-center align-items-center">
        <div className="col-4 border border-danger h-75 bg-light p-3">
          <p>{topic.title}</p>
          <p>{topic.description}</p>
          {/* <p>{topic.id}</p> */}

          <div>
            {topic?.list?.length > 0 ? (
              <div>
                {topic.list.map((topicQuestion) => (
                  <p>
                    {topicQuestion.title}{" "}
                    <button
                      className="btn btn-outline-secondary"
                      onClick={() => edit(topicQuestion)}
                    >
                      <span className="bi bi-pencil"></span>
                    </button>
                  </p>
                ))}
              </div>
            ) : (
              <div>Questions Not Available</div>
            )}
          </div>
        </div>
        <div className="col border border-danger h-75 bg-light  p-3">
          <div>
            <button
              className="btn btn-outline-info"
              onClick={() => isViewOpen(false)}
            >
              <span className="bi bi-x-lg"></span>
            </button>
          </div>
          <div className="container">
            <div>
              <label htmlFor="">Question</label>
              <textarea
                name=""
                id=""
                className="form-control"
                onChange={(e) => setQuestion(e.target.value)}
                value={question}
              ></textarea>
            </div>
            <div>
              <label htmlFor="">Option 1</label>
              <input
                type="text"
                className="form-control"
                onChange={(e) => setOption1(e.target.value)}
                value={option1}
              />
            </div>
            <div>
              <label htmlFor="">Option 2</label>
              <input
                type="text"
                className="form-control"
                onChange={(e) => setOption2(e.target.value)}
                value={option2}
              />
            </div>
            <div>
              <label htmlFor="">Option 3</label>
              <input
                type="text"
                className="form-control"
                onChange={(e) => setOption3(e.target.value)}
                value={option3}
              />
            </div>
            <div>
              <label htmlFor="">Option 4</label>
              <input
                type="text"
                className="form-control"
                onChange={(e) => setOption4(e.target.value)}
                value={option4}
              />
            </div>
            <div>
              <label htmlFor="">Correct Option</label>
              <input
                className="form-control"
                type="text"
                onChange={(e) => setCorrectOption(e.target.value)}
                value={correctOption}
              />
            </div>
          </div>

          <div>
            <button
              className="btn btn-outline-info"
              onClick={() => setStatus("New")}
            >
              Add Question
            </button>
            <button className="btn btn-outline-success" onClick={addQuestion}>
              {status === "Edit" ? "Update Question" : "Save Questions"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ViewTopic;
