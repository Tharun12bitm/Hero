from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Symptom(BaseModel):
    symptom: str

@app.post('/predict')
def predict(data: Symptom):
    symptom = data.symptom.lower()

    if 'chest pain' in symptom:
        return {
            'doctor': 'Cardiologist',
            'risk': 'High',
            'caretaker': 'Heart Care Nurse'
        }

    if 'paralysis' in symptom:
        return {
            'doctor': 'Neurologist',
            'risk': 'Medium',
            'caretaker': 'Physiotherapy Caretaker'
        }

    return {
        'doctor': 'General Physician',
        'risk': 'Low',
        'caretaker': 'General Caretaker'
    }