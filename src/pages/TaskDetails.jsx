import React from "react";

function TaskDetails() {
  return (
    <div>
      <nav>
        <div className="w-full bg-blue-700 text-white">
          <div className="flex items-center justify-between p-4">
            <div className="font-bold text-lg px-4">Task App</div>
            <div>
              <Link
                className="font-bold text-l px-[400px] hover:underline"
                to="all-tasks"
              >
                All Task
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default TaskDetails;
