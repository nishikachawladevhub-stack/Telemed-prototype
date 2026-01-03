import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
import pickle
import os

def train_model():
    """
    This function loads dummy data, trains a Decision Tree Classifier,
    and saves the trained model to a file.
    """
    # Create a simple, dummy dataset for demonstration purposes.
    # In a real-world scenario, you would load a real dataset from a file (e.g., CSV).
    data = {
        'symptom_1': [1, 0, 1, 0, 1, 0, 1],
        'symptom_2': [0, 1, 1, 0, 0, 1, 1],
        'symptom_3': [1, 0, 0, 1, 1, 0, 0],
        'symptom_4': [0, 1, 0, 1, 0, 1, 0],
        'disease': ['Cold', 'Flu', 'Flu', 'Cold', 'Dengue', 'Dengue', 'Typhoid']
    }
    df = pd.DataFrame(data)

    # Define features (symptoms) and target (disease)
    features = ['symptom_1', 'symptom_2', 'symptom_3', 'symptom_4']
    target = 'disease'

    X = df[features]
    y = df[target]

    # Split data into training and testing sets
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    # Initialize and train the model
    model = DecisionTreeClassifier()
    model.fit(X_train, y_train)

    # Save the trained model to a file using pickle
    if not os.path.exists('models'):
        os.makedirs('models')
    
    model_path = os.path.join('models', 'symptom_model.pkl')
    with open(model_path, 'wb') as f:
        pickle.dump(model, f)
    
    print(f"Model trained and saved to {model_path}")

if __name__ == '__main__':
    train_model()