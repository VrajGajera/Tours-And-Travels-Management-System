// Debug script to check registered users
console.log('🔍 Debug: Checking registered users in localStorage...\n');

// Check if we're in a browser environment
if (typeof window !== 'undefined') {
  const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
  
  console.log('📧 Registered Users:');
  if (registeredUsers.length === 0) {
    console.log('❌ No users found in localStorage');
  } else {
    registeredUsers.forEach((user, index) => {
      console.log(`${index + 1}. Email: ${user.email}`);
      console.log(`   Name: ${user.firstName} ${user.lastName}`);
      console.log(`   Password: ${user.password ? 'SET' : 'NOT SET'}`);
      console.log(`   ID: ${user.id}`);
      console.log('---');
    });
  }
  
  console.log(`\n📊 Total users: ${registeredUsers.length}`);
  
  // Check current user
  const currentUser = localStorage.getItem('user');
  if (currentUser) {
    console.log('\n👤 Current logged in user:');
    console.log(JSON.parse(currentUser));
  } else {
    console.log('\n❌ No user currently logged in');
  }
  
} else {
  console.log('❌ This script needs to run in a browser environment');
  console.log('Open browser console and run this script there');
} 