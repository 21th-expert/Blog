export interface User {
  _id: string;
  username: string;
}

export interface Post {
  _id: string;
  title: string;
  description: string;
  author: User;

  likes: User[];       // 👈 ObjectId refs (populated)
  dislikes: User[];    // 👈 ObjectId refs (populated)

  createdAt: string;
}
