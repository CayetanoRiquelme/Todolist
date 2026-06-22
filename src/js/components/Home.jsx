import React, { useState } from "react";

const Home = () => {
	const [tasks, setTasks] = useState([]);
	const [inputValue, setInputValue] = useState("");

	const addTask = (e) => {
		if (e.key === "Enter" && inputValue.trim() !== "") {
			setTasks([...tasks, inputValue]);
			setInputValue("");
		}
	};

	const deleteTask = (index) => {
		setTasks(tasks.filter((_, i) => i !== index));
	};

	return (
		<div className="container mt-5">
			<h1 className="text-center text-secondary display-1">
				todos
			</h1>

			<div
				className="mx-auto bg-white shadow"
				style={{ maxWidth: "600px" }}
			>
				<input
					type="text"
					className="form-control border-0 p-3"
					placeholder="What needs to be done?"
					value={inputValue}
					onChange={(e) => setInputValue(e.target.value)}
					onKeyDown={addTask}
				/>

				<ul className="list-group list-group-flush">
					{tasks.length === 0 ? (
						<li className="list-group-item text-muted">
							No hay tareas, añadir tareas
						</li>
					) : (
						tasks.map((task, index) => (
							<li
								key={index}
								className="list-group-item d-flex justify-content-between align-items-center"
							>
								{task}

								<button
									className="btn btn-sm text-danger border-0 delete-btn"
									onClick={() => deleteTask(index)}
								>
									✖
								</button>
							</li>
						))
					)}
				</ul>

				<div className="text-muted p-2 small">
					{tasks.length} item{tasks.length !== 1 ? "s" : ""} left
				</div>
			</div>
		</div>
	);
};

export default Home;
