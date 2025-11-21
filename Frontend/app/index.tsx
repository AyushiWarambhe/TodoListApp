import React, { useEffect, useState } from "react"
import {StyleSheet,Text,View,TextInput,TouchableOpacity, FlatList,Switch,} from "react-native";
import axios from "axios";

interface Todo {
  _id: string;
  text: string;
  completed: boolean;
}
const API = "http://10.210.108.168:5000";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [input, setInput] = useState("")
  const [editId, setEditId] = useState<string | null>(null)

  useEffect(() => { fetchTodos() }, [])

  const fetchTodos = async () => {
    try {
      const res = await axios.get(`${API}/todos`)
      setTodos(res.data)
    } catch (err) {
      console.log("Error fetching todos", err)
    }
  }

  const handleAddOrUpdate = async () => {
    if (!input.trim()) return
    try {
      if (editId) {
        const res = await axios.put(`${API}/todos/${editId}`, { text: input })
        setTodos(prev => prev.map(t => (t._id == editId ? res.data : t)))
        setEditId(null)
      } else {
        const res = await axios.post(`${API}/todos`, { text: input })
        setTodos(prev => [...prev, res.data])
      }
      setInput("")
    } catch (err) {
      console.log("Error saving todo", err)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`${API}/todos/${id}`)
      setTodos(prev => prev.filter(todo => todo._id !== id))
    } catch (err) {
      console.log("Delete error", err)
    }
  }

  const toggleComplete = async (id: string) => {
    try {
      const res = await axios.patch(`${API}/todos/${id}/toggle`)
      setTodos(prev => prev.map(t => (t._id == id ? res.data : t)))
    } catch (err) {
      console.log("Toggle error", err)
    }
  }

  const handleEdit = (todo: Todo) => {
    setInput(todo.text)
    setEditId(todo._id)
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My TodoList</Text>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Add Todos.."
          value={input}
          onChangeText={setInput}
          style={styles.input}
        />

        <TouchableOpacity onPress={handleAddOrUpdate} style={styles.btn}>
          <Text style={styles.btnText}>{editId ? "Update" : "Add"}</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={todos}
        keyExtractor={item => item._id}
        renderItem={({ item }) => (
          <View style={styles.todoItem}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Switch
                value={item.completed}
                onValueChange={() => toggleComplete(item._id)}
              />
              <Text
                style={[
                  styles.todoText,
                  item.completed && styles.completedText,
                  { marginLeft: 10 },
                ]}
              >
                {item.text}
              </Text>
            </View>

            <View style={styles.actions}>
              <TouchableOpacity onPress={() => handleEdit(item)} style={styles.actionBtn}>
                <Text style={styles.actionText}>Fix</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => handleDelete(item._id)} style={styles.actionBtn}>
                <Text style={styles.actionText}>Remove</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}
 // Style Sheet
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 55,
    paddingHorizontal: 20,
    backgroundColor: "#0B1E3B", 
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
    color: "#E8F1FF",
    letterSpacing: 1,
  },
  inputContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 22,
  },
  input: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 10,
    fontSize: 16,
    color: "#0B1E3B",
  },
  btn: {
    backgroundColor: "#1A73E8",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  btnText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },
  todoItem: {
    backgroundColor: "#E8F1FF",
    padding: 12,
    borderRadius: 14,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#BFD6FF",
  },
  todoText: {
    fontSize: 16,
    color: "#0B1E3B",
    fontWeight: "500",
  },
  completedText: {
    textDecorationLine: "line-through",
    opacity: 0.5,
  },
  actions: {
    flexDirection: "row",
    gap: 12,
  },
  actionBtn: {
    padding: 5,
  },
  actionText: {
    color: "#1A73E8",
    fontWeight: "600",
  },
})

//Done