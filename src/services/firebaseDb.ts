import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  getDocs, 
  query, 
  where, 
  orderBy,
  onSnapshot,
  Timestamp 
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { Task } from '../types/task';
import { PlanVersion } from '../types/schedule';

export class FirebaseDbService {
  // Tasks collection
  static async createTask(userId: string, task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const taskData = {
      ...task,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    };
    
    const docRef = await addDoc(collection(db, 'users', userId, 'tasks'), taskData);
    return docRef.id;
  }

  static async updateTask(userId: string, taskId: string, updates: Partial<Task>): Promise<void> {
    const taskRef = doc(db, 'users', userId, 'tasks', taskId);
    await updateDoc(taskRef, {
      ...updates,
      updatedAt: Timestamp.now()
    });
  }

  static async deleteTask(userId: string, taskId: string): Promise<void> {
    const taskRef = doc(db, 'users', userId, 'tasks', taskId);
    await deleteDoc(taskRef);
  }

  static async getTasks(userId: string): Promise<Task[]> {
    const tasksRef = collection(db, 'users', userId, 'tasks');
    const q = query(tasksRef, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate().toISOString() || new Date().toISOString(),
      updatedAt: doc.data().updatedAt?.toDate().toISOString() || new Date().toISOString()
    })) as Task[];
  }

  static subscribeToTasks(userId: string, callback: (tasks: Task[]) => void): () => void {
    const tasksRef = collection(db, 'users', userId, 'tasks');
    const q = query(tasksRef, orderBy('createdAt', 'desc'));
    
    return onSnapshot(q, (querySnapshot) => {
      const tasks = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate().toISOString() || new Date().toISOString(),
        updatedAt: doc.data().updatedAt?.toDate().toISOString() || new Date().toISOString()
      })) as Task[];
      callback(tasks);
    });
  }

  // Plans collection
  static async savePlan(userId: string, plan: PlanVersion): Promise<void> {
    const planRef = doc(db, 'users', userId, 'plans', plan.date);
    await updateDoc(planRef, {
      ...plan,
      createdAt: Timestamp.now()
    }).catch(async () => {
      // If document doesn't exist, create it
      await addDoc(collection(db, 'users', userId, 'plans'), {
        ...plan,
        createdAt: Timestamp.now()
      });
    });
  }

  static async getPlan(userId: string, date: string): Promise<PlanVersion | null> {
    const planRef = doc(db, 'users', userId, 'plans', date);
    const planDoc = await getDocs(collection(db, 'users', userId, 'plans'));
    
    const planData = planDoc.docs.find(doc => doc.data().date === date);
    if (planData) {
      return {
        ...planData.data(),
        createdAt: planData.data().createdAt?.toDate().toISOString() || new Date().toISOString()
      } as PlanVersion;
    }
    return null;
  }

  // User preferences
  static async saveUserPrefs(userId: string, prefs: any): Promise<void> {
    const prefsRef = doc(db, 'users', userId, 'preferences', 'main');
    await updateDoc(prefsRef, {
      ...prefs,
      updatedAt: Timestamp.now()
    }).catch(async () => {
      await addDoc(collection(db, 'users', userId, 'preferences'), {
        ...prefs,
        updatedAt: Timestamp.now()
      });
    });
  }

  static async getUserPrefs(userId: string): Promise<any> {
    const prefsRef = doc(db, 'users', userId, 'preferences', 'main');
    const prefsDoc = await getDocs(collection(db, 'users', userId, 'preferences'));
    
    if (!prefsDoc.empty) {
      return prefsDoc.docs[0].data();
    }
    return null;
  }
}

