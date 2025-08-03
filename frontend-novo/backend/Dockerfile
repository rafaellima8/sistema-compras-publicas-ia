# Dockerfile para backend Flask
FROM python:3.11-slim
WORKDIR /app/backend
COPY requirements.txt ../
RUN pip install --no-cache-dir -r ../requirements.txt
COPY . .
EXPOSE 5050
CMD ["python", "api_backend.py"]
