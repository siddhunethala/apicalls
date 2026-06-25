from fastapi import FastAPI
from pydantic import BaseModel
app = FastAPI()
class Student(BaseModel):
    name: str
    age: int
    grade: str

students=[]
next_id = 1

@app.get("/")
def read_root():
    return {"message": "Welcome to the FastAPI application!"}

@app.post("/students/")
def create_student(student: Student):
    global next_id
    new_student = {
        "id": next_id,
        "name": student.name,
        "age": student.age,
        "grade": student.grade
    }
    next_id += 1
    students.append(new_student)
    return "student created successfully"

@app.get("/info/")
def get_students():
    return students
