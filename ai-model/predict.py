import pickle
import pandas as pd
import os

def predict_symptom(symptoms):
    """
    This function loads the trained model and uses it to predict a disease
    based on the provided symptoms.
    
    Args:
        symptoms (list): A list of symptoms (e.g., [1, 0, 1, 0] for 'fever' and 'symptom_3').
    
    Returns:
        str: The predicted disease name.
    """
    # Define the path to the saved model file
    model_path = os.path.join('models', 'symptom_model.pkl')
    
    # Check if the model file exists
    if not os.path.exists(model_path):
        return "Error: Model file not found. Please run 'train_model.py' first."

    # Load the trained model from the file
    with open(model_path, 'rb') as f:
        model = pickle.load(f)

    # Convert the input symptoms into a DataFrame, which is the format
    # expected by the scikit-learn model.
    input_data = pd.DataFrame([symptoms], columns=['symptom_1', 'symptom_2', 'symptom_3', 'symptom_4'])

    # Make the prediction
    prediction = model.predict(input_data)

    # Return the predicted disease
    return prediction[0]

# Example usage:
if __name__ == '__main__':
    # This example assumes the user inputs symptoms as a list of 1s and 0s.
    # A real application would likely process a string of symptoms into this format.
    sample_symptoms = [1, 0, 0, 1]
    predicted_disease = predict_symptom(sample_symptoms)
    print(f"Symptoms: {sample_symptoms}")
    print(f"Predicted Disease: {predicted_disease}")