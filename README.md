# testailab

## Run locally

Create a virtual environment and install the Python dependencies:

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

Install the frontend dependencies and build the static files:

```bash
npm install
npm run build
```

Run the app with FastAPI serving both the API and the built frontend:

```bash
uvicorn main:app --port 8000
```

The deployment pipeline builds the frontend on the server before starting the
app.