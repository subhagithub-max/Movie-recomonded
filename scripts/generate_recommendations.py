import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import linear_kernel
import json
import os
import numpy as np

# Sample Movie Dataset
movies_data = [
    {"id": 1, "title": "Inception", "genre": "Sci-Fi Action Thriller", "description": "A thief who steals corporate secrets through the use of dream-sharing technology."},
    {"id": 2, "title": "Interstellar", "genre": "Sci-Fi Drama Adventure", "description": "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival."},
    {"id": 3, "title": "The Dark Knight", "genre": "Action Crime Drama", "description": "When the menace known as the Joker emerges from his mysterious past, he wreaks havoc and chaos on the people of Gotham."},
    {"id": 4, "title": "Pulp Fiction", "genre": "Crime Drama", "description": "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption."},
    {"id": 5, "title": "The Matrix", "genre": "Action Sci-Fi", "description": "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers."},
    {"id": 6, "title": "Fight Club", "genre": "Drama", "description": "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into something much, much more."},
    {"id": 7, "title": "Forrest Gump", "genre": "Drama Romance", "description": "The presidencies of Kennedy and Johnson, the events of Vietnam, Watergate and other historical events unfold from the perspective of an Alabama man with an IQ of 75."},
    {"id": 8, "title": "The Shawshank Redemption", "genre": "Drama", "description": "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency."},
    {"id": 9, "title": "The Godfather", "genre": "Crime Drama", "description": "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son."},
    {"id": 10, "title": "Avengers: Endgame", "genre": "Action Sci-Fi Adventure", "description": "After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions."},
    {"id": 11, "title": "Titanic", "genre": "Romance Drama", "description": "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic."},
    {"id": 12, "title": "Joker", "genre": "Crime Drama Thriller", "description": "In Gotham City, mentally troubled comedian Arthur Fleck is disregarded and mistreated by society. He then embarks on a downward spiral of revolution and bloody crime."},
    {"id": 13, "title": "Parasite", "genre": "Comedy Drama Thriller", "description": "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan."},
    {"id": 14, "title": "Spider-Man: Into the Spider-Verse", "genre": "Animation Action Adventure", "description": "Teen Miles Morales becomes the Spider-Man of his universe, and must join with five spider-powered individuals from other dimensions to stop a threat for all realities."},
    {"id": 15, "title": "The Lion King", "genre": "Animation Adventure Drama", "description": "Lion prince Simba and his father are targeted by his bitter uncle, who wants to ascend the throne himself."},
    {"id": 16, "title": "Gladiator", "genre": "Action Adventure Drama", "description": "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery."},
    {"id": 17, "title": "The Silence of the Lambs", "genre": "Crime Drama Thriller", "description": "A young F.B.I. cadet must receive the help of an incarcerated and manipulative cannibal killer to help catch another serial killer, a madman who skins his victims."},
    {"id": 18, "title": "Coco", "genre": "Animation Adventure Family", "description": "Aspiring musician Miguel, confronted with his family's ancestral ban on music, enters the Land of the Dead to find his great-great-grandfather, a legendary singer."},
    {"id": 19, "title": "Whiplash", "genre": "Drama Music", "description": "A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing to realize a student's potential."},
    {"id": 20, "title": "La La Land", "genre": "Comedy Drama Music", "description": "While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations for the future."}
]

def generate_recommendations():
    print("Loading data...")
    df = pd.DataFrame(movies_data)
    
    # Preprocessing
    print("Processing features...")
    # Combine genre and description for content-based filtering
    df['content'] = df['genre'] + " " + df['description']
    
    # TF-IDF Vectorization
    print("Calculating TF-IDF...")
    tfidf = TfidfVectorizer(stop_words='english')
    tfidf_matrix = tfidf.fit_transform(df['content'])
    
    # Cosine Similarity
    print("Calculating Cosine Similarity...")
    cosine_sim = linear_kernel(tfidf_matrix, tfidf_matrix)
    
    # Ensure output directories exist
    # Determine the directory relative to this script
    script_dir = os.path.dirname(os.path.abspath(__file__))
    # Assuming script is in /scripts, we want to go to /public/data
    output_dir = os.path.join(script_dir, '..', 'public', 'data')
    
    os.makedirs(output_dir, exist_ok=True)
    
    print(f"Exporting data to {output_dir}...")
    
    # Save Movies List
    df_export = df[['id', 'title', 'genre', 'description']]
    df_export.to_json(os.path.join(output_dir, 'movies.json'), orient='records')
    
    # Save Similarity Matrix
    # Convert numpy array to list for JSON serialization
    with open(os.path.join(output_dir, 'similarity.json'), 'w') as f:
        json.dump(cosine_sim.tolist(), f)
    
    print("Done! Data generated successfully.")

if __name__ == "__main__":
    generate_recommendations()
