FROM python:3.8-slim

WORKDIR /server

COPY requirements.txt requirements.txt
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 4000
CMD ["python", "server.py"]