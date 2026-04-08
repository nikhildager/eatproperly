import React, { useState } from "react";

export default function App() {
  const [mealDate, setMealDate] = useState("");
  const [meals, setMeals] = useState({
    breakfast: "",
    lunch: "",
    dinner: "",
    junkFood: "no",
  });

  const [savedMeals, setSavedMeals] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  const handleChange = (mealType, value) => {
    setMeals((prev) => ({ ...prev, [mealType]: value }));
  };

  const getHealthMessage = (mealPlan) => {
    const missedMeal = !mealPlan.breakfast || !mealPlan.lunch || !mealPlan.dinner;
    if (missedMeal) {
      return "Please take proper diet, my love ❤️";
    }
    if (mealPlan.junkFood === "yes") {
      return "A little less junk food, pretty girl 😘";
    }
    return "Perfect diet! I’m proud of you, jaan ❤️";
  };

  const getLoveNote = (mealPlan) => {
    const missedMeal = !mealPlan.breakfast || !mealPlan.lunch || !mealPlan.dinner;
    if (missedMeal) {
      return "You need to take care of yourself for me too 💖";
    }
    if (mealPlan.junkFood === "yes") {
      return "Still cute, but let’s choose healthy food next time 😄💕";
    }
    return "You ate well today, and that makes me happy 🥰";
  };

  const saveMeals = () => {
    if (!mealDate && !meals.breakfast && !meals.lunch && !meals.dinner) return;

    const mealData = {
      date: mealDate,
      ...meals,
      message: getHealthMessage(meals),
      loveNote: getLoveNote(meals),
    };

    if (editingIndex !== null) {
      const updated = [...savedMeals];
      updated[editingIndex] = mealData;
      setSavedMeals(updated);
      setEditingIndex(null);
    } else {
      setSavedMeals([mealData, ...savedMeals]);
    }

    setMealDate("");
    setMeals({ breakfast: "", lunch: "", dinner: "", junkFood: "no" });
  };

  const editMeals = (index) => {
    const selected = savedMeals[index];
    setMealDate(selected.date || "");
    setMeals({
      breakfast: selected.breakfast || "",
      lunch: selected.lunch || "",
      dinner: selected.dinner || "",
      junkFood: selected.junkFood || "no",
    });
    setEditingIndex(index);
  };

  const deleteMeals = (index) => {
    setSavedMeals(savedMeals.filter((_, i) => i !== index));
    if (editingIndex === index) {
      setMealDate("");
      setMeals({ breakfast: "", lunch: "", dinner: "", junkFood: "no" });
      setEditingIndex(null);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.floatingHeart1}>❤️</div>
      <div style={styles.floatingHeart2}>💖</div>
      <div style={styles.floatingHeart3}>💕</div>

      <div style={styles.card}>
        <div style={styles.topBadge}>Made with love for DEEPU 💘</div>
        <h1 style={styles.title}>❤️ DEEPU's Meal Planner ❤️</h1>
        <p style={styles.subtitle}>For DEEPU ❤️ — eat well, stay happy, and keep smiling for me 😊</p>
        <p style={styles.smallLoveText}>A little reminder from me: your health matters to my heart too 💗</p>

        <div style={styles.section}>
          <label style={styles.label}>Date</label>
          <input
            type="date"
            value={mealDate}
            onChange={(e) => setMealDate(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.section}>
          <label style={styles.label}>Breakfast</label>
          <input
            type="text"
            placeholder="What did my love eat for breakfast?"
            value={meals.breakfast}
            onChange={(e) => handleChange("breakfast", e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.section}>
          <label style={styles.label}>Lunch</label>
          <input
            type="text"
            placeholder="What did my love eat for lunch?"
            value={meals.lunch}
            onChange={(e) => handleChange("lunch", e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.section}>
          <label style={styles.label}>Dinner</label>
          <input
            type="text"
            placeholder="What did my love eat for dinner?"
            value={meals.dinner}
            onChange={(e) => handleChange("dinner", e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.section}>
          <label style={styles.label}>Did you eat junk food?</label>
          <select
            value={meals.junkFood}
            onChange={(e) => handleChange("junkFood", e.target.value)}
            style={styles.input}
          >
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>

        <button onClick={saveMeals} style={styles.saveButton}>
          {editingIndex !== null ? "Update Meals With Love" : "Save Meals With Love"}
        </button>

        <div style={styles.quoteBox}>
          “Eat well, my love. A healthy you is the prettiest thing to my heart.” 💞
        </div>

        <div style={{ marginTop: "24px" }}>
          <h2 style={styles.listTitle}>❤️ Saved Meal Plans ❤️</h2>
          {savedMeals.length === 0 ? (
            <div style={styles.empty}>No meal plans saved yet, my love 🌸</div>
          ) : (
            savedMeals.map((meal, index) => (
              <div key={index} style={styles.mealCard}>
                <p><strong>Date:</strong> {meal.date || "-"}</p>
                <p><strong>Breakfast:</strong> {meal.breakfast || "-"}</p>
                <p><strong>Lunch:</strong> {meal.lunch || "-"}</p>
                <p><strong>Dinner:</strong> {meal.dinner || "-"}</p>
                <p><strong>Junk Food:</strong> {meal.junkFood}</p>
                <p style={styles.message}>{meal.message}</p>
                <p style={styles.loveNote}>{meal.loveNote}</p>
                <div style={styles.buttonRow}>
                  <button onClick={() => editMeals(index)} style={styles.editButton}>Edit</button>
                  <button onClick={() => deleteMeals(index)} style={styles.deleteButton}>Delete</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 30%, #ffd1ff 65%, #fbc2eb 100%)",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    position: "relative",
    overflow: "hidden",
  },
  floatingHeart1: {
    position: "absolute",
    top: "40px",
    left: "60px",
    fontSize: "42px",
    opacity: 0.45,
  },
  floatingHeart2: {
    position: "absolute",
    top: "100px",
    right: "70px",
    fontSize: "36px",
    opacity: 0.35,
  },
  floatingHeart3: {
    position: "absolute",
    bottom: "50px",
    left: "120px",
    fontSize: "40px",
    opacity: 0.4,
  },
  card: {
    width: "100%",
    maxWidth: "760px",
    background: "linear-gradient(180deg, #ffffff 0%, #fff7fb 45%, #fff1f2 100%)",
    borderRadius: "24px",
    padding: "28px",
    boxShadow: "0 14px 40px rgba(190, 24, 93, 0.25)",
    border: "1px solid rgba(255,255,255,0.8)",
    position: "relative",
    zIndex: 2,
  },
  topBadge: {
    display: "inline-block",
    marginBottom: "14px",
    padding: "8px 14px",
    borderRadius: "999px",
    background: "#ffe4e6",
    color: "#be185d",
    fontWeight: "bold",
    fontSize: "13px",
  },
  title: {
    margin: 0,
    marginBottom: "8px",
    textAlign: "center",
    color: "#e11d48",
    fontSize: "34px",
  },
  subtitle: {
    marginTop: 0,
    color: "#6b2148",
    marginBottom: "8px",
    textAlign: "center",
    fontSize: "16px",
  },
  smallLoveText: {
    textAlign: "center",
    color: "#9d174d",
    marginTop: 0,
    marginBottom: "24px",
    fontStyle: "italic",
  },
  section: {
    marginBottom: "16px",
  },
  label: {
    display: "block",
    marginBottom: "6px",
    fontWeight: "bold",
    color: "#831843",
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "12px",
    border: "1px solid #f9a8d4",
    fontSize: "14px",
    boxSizing: "border-box",
    background: "#fff",
    outline: "none",
  },
  saveButton: {
    padding: "12px 16px",
    background: "linear-gradient(135deg, #e11d48, #fb7185)",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    width: "100%",
    fontWeight: "bold",
    fontSize: "15px",
    boxShadow: "0 8px 18px rgba(225,29,72,0.28)",
  },
  quoteBox: {
    marginTop: "16px",
    padding: "14px",
    borderRadius: "14px",
    background: "#fff1f2",
    color: "#9f1239",
    textAlign: "center",
    fontStyle: "italic",
    border: "1px solid #fecdd3",
  },
  listTitle: {
    marginBottom: "12px",
    textAlign: "center",
    color: "#e11d48",
  },
  empty: {
    padding: "16px",
    textAlign: "center",
    border: "1px dashed #f9a8d4",
    borderRadius: "12px",
    color: "#9d174d",
    background: "#fff7fb",
  },
  mealCard: {
    border: "1px solid #fecdd3",
    borderRadius: "16px",
    padding: "16px",
    marginBottom: "14px",
    background: "linear-gradient(180deg, #fff0f5 0%, #fff7fb 100%)",
    boxShadow: "0 6px 16px rgba(244, 114, 182, 0.12)",
  },
  message: {
    marginTop: "10px",
    fontWeight: "bold",
    color: "#be123c",
  },
  loveNote: {
    marginTop: "6px",
    color: "#9d174d",
    fontStyle: "italic",
  },
  buttonRow: {
    marginTop: "12px",
    display: "flex",
    gap: "10px",
  },
  editButton: {
    padding: "8px 14px",
    borderRadius: "10px",
    border: "1px solid #f9a8d4",
    background: "#fff",
    cursor: "pointer",
    color: "#9d174d",
    fontWeight: "bold",
  },
  deleteButton: {
    padding: "8px 14px",
    borderRadius: "10px",
    border: "1px solid #fb7185",
    background: "#fff",
    color: "#e11d48",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
