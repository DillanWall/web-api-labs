import { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import { addTask, deleteTask, getTasks, updateTask } from '../api/tasky-api';
import AddTaskForm from '../components/Form';
import Task from '../components/Task';

function TasksPage() {
  const [taskState, setTaskState] = useState({ tasks: [] });
  const [formState, setFormState] = useState({
    title: '',
    description: '',
    deadline: '',
    priority: 'Low',
  });

  useEffect(() => {
    getTasks().then((tasks) => {
      setTaskState({ tasks });
    });
  }, []);

  const doneHandler = (taskIndex) => {
    const tasks = [...taskState.tasks];
    tasks[taskIndex].done = !tasks[taskIndex].done;
    updateTask(tasks[taskIndex]);
    setTaskState({ tasks });
  };

  const deleteHandler = (taskIndex) => {
    const tasks = [...taskState.tasks];
    const id = tasks[taskIndex]._id;
    tasks.splice(taskIndex, 1);
    deleteTask(id);
    setTaskState({ tasks });
  };

  const formChangeHandler = (event) => {
    const form = { ...formState, [event.target.name]: event.target.value };
    setFormState(form);
  };

  const formSubmitHandler = async (event) => {
    event.preventDefault();
    const tasks = taskState.tasks ? [...taskState.tasks] : [];
    const newTask = await addTask({ ...formState });
    tasks.push(newTask);
    setTaskState({ tasks });
  };

  return (
    <>
      <Container maxWidth="md" component="main">
        <Grid
          container
          spacing={5}
          sx={{
            justifyContent: 'center',
          }}
        >
          {taskState.tasks.map((task, index) => (
            <Task
              title={task.title}
              description={task.description}
              deadline={task.deadline}
              done={task.done}
              priority={task.priority}
              key={task._id}
              markDone={() => doneHandler(index)}
              deleteTask={() => deleteHandler(index)}
            />
          ))}
        </Grid>
      </Container>

      <Container
        component="footer"
        sx={{
          borderTop: (theme) => `1px solid ${theme.palette.divider}`,
          my: 6,
          py: 6,
        }}
      >
        <Grid
          container
          sx={{
            justifyContent: 'center',
          }}
        >
          <AddTaskForm submit={formSubmitHandler} change={formChangeHandler} />
        </Grid>
      </Container>
    </>
  );
}

export default TasksPage;
