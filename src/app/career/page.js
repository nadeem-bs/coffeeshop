import styles from "./page.module.css";

const careers = [
  {
    title: "Barista",
    location: "Pune",
    experience: "0-2 Years",
    salary: "₹15,000 - ₹25,000"
  },
  {
    title: "Store Manager",
    location: "Pune",
    experience: "3+ Years",
    salary: "₹35,000 - ₹60,000"
  },
  {
    title: "Cashier",
    location: "Pune",
    experience: "0-1 Year",
    salary: "₹12,000 - ₹20,000"
  },
  {
    title: "Marketing Executive",
    location: "Pune",
    experience: "1-3 Years",
    salary: "₹25,000 - ₹40,000"
  }
];

export default function Career() {
  return (
    <div className={styles.container}>
      <h1>Join Our Team ☕</h1>
      <p>
        We're always looking for passionate people to join Brew Bliss.
      </p>

      <div className={styles.jobs}>
        {careers.map((job, index) => (
          <div key={index} className={styles.jobCard}>
            <h2>{job.title}</h2>
            <p><strong>Location:</strong> {job.location}</p>
            <p><strong>Experience:</strong> {job.experience}</p>
            <p><strong>Salary:</strong> {job.salary}</p>

            <button>Apply Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}