import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  private user = [
  {
    id: 1,
    name: 'Raj Sharma',
    role: 'Admin',
    email: 'raj.sharma@example.com'
  },
  {
    id: 2,
    name: 'Amit Verma',
    role: 'User',
    email: 'amit.verma@example.com'
  },
  {
    id: 3,
    name: 'Priya Singh',
    role: 'Moderator',
    email: 'priya.singh@example.com'
  },
  {
    id: 4,
    name: 'Neha Gupta',
    role: 'User',
    email: 'neha.gupta@example.com'
  },
  {
    id: 5,
    name: 'Rohit Patel',
    role: 'User',
    email: 'rohit.patel@example.com'
  }
];

  findAll(role?: 'User' | 'Admin' | 'Moderator'){
    if(role){
      return this.user.filter(user => user.role === role);
    }
    return this.user;
  }

  findOne(id: number){
    return this.user.filter(user => user.id === id)
  }

  create(user: {name:string, role:'User' | 'Admin' | 'Moderator', email:string}){
    const sortedUser = this.user.sort((a,b)=> b.id - a.id)
    const newUser = {
      id: sortedUser[0].id+1,
      ...user
    }
    this.user.push(newUser);
    return user;
  }

  update(id : number, updatedUser: {name?:string, role?:'User' | 'Admin' | 'Moderator', email?:string}){
    this.user = this.user.map(user => {
      if(user.id === id){
        return {...user, ...updatedUser};
      }
      return user;
    })

    return this.findOne(id);
  }

  deleteOne(id: number){
    this.user = this.user.filter(user=> user.id !== id)
    return this.user;
  }
 
}
