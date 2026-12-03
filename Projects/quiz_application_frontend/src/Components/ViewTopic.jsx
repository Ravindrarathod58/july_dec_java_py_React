function ViewTopic({ topic, isViewOpen }) {
  return (
    <div
      className="position-absolute top-0 border border-danger w-100 d-flex justify-content-center align-align-items-center"
      style={{ left: 0, minHeight: "100vh", backdropFilter: "blur(3px)" }}
    >
      <div className="row w-75 justify-content-center align-items-center">
        <div className="col-4 border border-danger h-75 bg-light p-3">
          <p>{topic.title}</p>
          <p>{topic.description}</p>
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
              <textarea name="" id="" className="form-control"></textarea>
            </div>
            <div>
              <label htmlFor="">Option 1</label>
              <input type="text" className="form-control" />
            </div>
            <div>
              <label htmlFor="">Option 2</label>
              <input type="text" className="form-control" />
            </div>
            <div>
              <label htmlFor="">Option 3</label>
              <input type="text" className="form-control" />
            </div>
            <div>
              <label htmlFor="">Option 4</label>
              <input type="text" className="form-control" />
            </div>
            <div>
              <label htmlFor="">Correct Option</label>
              <input className="form-control" type="text" />
            </div>
          </div>

          <div>
            <button className="btn btn-outline-info">Add Question</button>
            <button className="btn btn-outline-success">Save Questions</button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ViewTopic;
