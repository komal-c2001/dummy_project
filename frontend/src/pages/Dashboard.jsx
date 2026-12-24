import {
  Users,
  GraduationCap,
  Trophy,
  CalendarDays
} from "lucide-react";

import { PageHeader } from "../components/Common";

const statistics = [
  { title: "Total Students", value: 120, icon: Users },
  { title: "Faculty Members", value: 18, icon: GraduationCap },
  { title: "Achievements", value: 35, icon: Trophy },
  { title: "Total Semesters", value: 4, icon: CalendarDays }
];

function Dashboard() {
  const semesterProgress = [100, 100, 80, 60];

  return (
    <>
      <PageHeader
        title="Dashboard Overview"
        description="Welcome to Best Outgoing MCA Student Portal."
      />

      <div className="stats-grid">

        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div className="stat-card" key={item.title}>
              <Icon size={28} />
              <h2>{item.value}</h2>
              <p>{item.title}</p>
            </div>
          );
        })}

      </div>

      <div className="content-grid">

        <section className="panel">
          <h3>Semester Progress</h3>

          {semesterProgress.map((progress, index) => (
            <div className="progress-item" key={index}>
              <div className="progress-label">
                <span>Semester {index + 1}</span>
                <span>{progress}%</span>
              </div>

              <div className="progress-bar">
                <div
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          ))}
        </section>

        <section className="panel">
          <h3>Top Students</h3>

          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Student</th>
                <th>Score</th>
              </tr>
            </thead>

            <tbody>
              <tr><td>1</td><td>Student A</td><td>89.33%</td></tr>
              <tr><td>2</td><td>Student B</td><td>85.00%</td></tr>
              <tr><td>3</td><td>Student C</td><td>82.50%</td></tr>
            </tbody>
          </table>
        </section>

      </div>
    </>
  );
}

export default Dashboard;