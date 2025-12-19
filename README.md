# Income and Expense Tracker Web App

A mobile-ready web application designed to help users efficiently track their income and expenses, providing clear financial insights and management tools.

📦 **Project Overview**

This project transforms a simulated Excel-based income and expense tracker into a fully functional, mobile-friendly web app. It allows users to record, categorize, and review their financial transactions with ease. The app now supports **automated parsing of M-PESA messages** to streamline data entry.

🚀 **Key Features**

*   **Smart M-PESA Parsing**: Paste your M-PESA confirmation messages to auto-fill details (Amount, Transaction Cost, Date, Recipient).
*   **Add, edit, and delete** income and expense transactions.
*   **Categorize transactions** by type (e.g., Shopping, Fuel, Rent).
*   **View transaction history** with date and cost details.
*   **Mobile-responsive design** for seamless use on smartphones and tablets.
*   **Lightweight SQLite database** for efficient local data storage.

💻 **Technologies Used**

*   **Frontend**: HTML5, CSS3, JavaScript (Vanilla).
*   **Backend**: Python (Flask).
*   **Database**: SQLite for local data persistence.

⚙️ **Installation Requirements**

*   Python 3.x
*   Modern web browser for frontend access.

💻 **Installation Instructions**

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd income-expense-tracker
    ```

2.  **Create and Activate Virtual Environment** (Recommended):
    ```bash
    # Windows
    python -m venv .venv
    .\.venv\Scripts\activate

    # macOS/Linux
    python3 -m venv .venv
    source .venv/bin/activate
    ```

3.  **Install dependencies**:
    ```bash
    pip install -r backend/requirements.txt
    ```

4.  **Initialize the SQLite database**:
    ```bash
    python database/init_db.py
    ```

5.  **Start the development server**:
    ```bash
    python backend/app.py
    ```

6.  Open your browser and navigate to `http://localhost:5000`.

🤪 **Basic Usage**

*   **Manual Entry**: Use the form to input new income or expense transactions manually.
*   **Auto-Paste**: Paste an M-PESA confirmation message into the text area to automatically populate the Amount (including transaction fees) and Date.
*   **View History**: Monitor your financial activity in the list view.
*   **Manage**: Delete transactions with the red 'x' button.

⚙️ **Configuration Options**

*   Database file location can be configured in `backend/app.py`.
*   Frontend theme and responsiveness can be customized via `frontend/style.css`.

🐛 **Troubleshooting**

*   **Database Locked**: Ensure no other instance or tool has the `expenses.db` file open.
*   **Port In Use**: If port 5000 is busy, modify the port in `backend/app.py`.
*   **Parsing Issues**: Ensure the M-PESA message format matches standard confirmation texts (e.g., "Ksh1,200.00 sent to...").

🧼 **Contributing**

1.  Fork the repository.
2.  Create a new branch: `git checkout -b feature/your-feature`.
3.  Commit your changes: `git commit -m 'Add your feature'`.
4.  Push to your branch: `git push origin feature/your-feature`.
5.  Open a pull request for review.

📄 **License**

This project is licensed under the MIT License.

📂 **Code Structure Overview**

```text
income-expense-tracker/
├── backend/            # Python Flask server and API routes
├── frontend/           # HTML, CSS, JavaScript files for UI
├── database/           # SQLite database script (init_db.py) and db file
├── README.md           # Project documentation
└── requirements.txt    # Python dependencies
```

Built to empower users with simple, accessible financial tracking on any device.
