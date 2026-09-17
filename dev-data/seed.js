import 'dotenv/config';
import Notification from '../model.js';
import connectDB from './db.js';

const importsData = async () => {
  try {
    await connectDB();

    console.log('Products successfully loaded into database');

    process.exit();
  } catch (error) {
    console.error(error);

    process.exit(1);
  }
};

const deleteData = async () => {
  try {
    await connectDB();

    await Notification.deleteMany();

    console.log('Notifications successfully deleted');

    process.exit();
  } catch (error) {
    console.error(error);

    process.exit(1);
  }
};

if (process.argv[2] === '--import') {
  importsData();
} else if (process.argv[2] === '--delete') {
  deleteData();
}
