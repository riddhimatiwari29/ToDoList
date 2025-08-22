$(document).ready(function () {
  loadTasks();

  // Handle form submission
  $('#todoForm').on('submit', function (e) {
    e.preventDefault();
    const taskText = $('#taskInput').val().trim();
    const priority = $('#prioritySelect').val();

    if (!taskText) return;

    const newTask = {
      text: taskText,
      priority: priority,
      done: false,
      time: new Date().toLocaleString()
    };

    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.push(newTask);
    localStorage.setItem('tasks', JSON.stringify(tasks));

    $('#taskInput').val('');
    loadTasks();
  });

  // Load tasks from storage
  function loadTasks(filter = 'all') {
    const taskList = $('#taskList');
    taskList.empty();

    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    tasks.forEach((task, index) => {
      if ((filter === 'active' && task.done) || (filter === 'completed' && !task.done)) return;

      const taskClass = task.done ? 'completed' : '';
      const priorityClass = `priority-badge priority-${task.priority}`;

      const item = `
        <li class="list-group-item task-item ${taskClass}">
          <div>
            <span class="fw-bold task-text" data-index="${index}" style="cursor:pointer;">${task.text}</span><br>
            <small class="text-muted">${task.time}</small>
          </div>
          <div class="text-end">
            <span class="${priorityClass}">${task.priority}</span><br>
            <button class="btn btn-sm btn-danger mt-2 delete-btn" data-index="${index}">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </li>
      `;
      taskList.append(item);
    });
  }

  // Toggle completion
  $(document).on('click', '.task-text', function () {
    const index = $(this).data('index');
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks[index].done = !tasks[index].done;
    localStorage.setItem('tasks', JSON.stringify(tasks));
    loadTasks($('.filter-btn.active').data('filter'));
  });

  // Delete task
  $(document).on('click', '.delete-btn', function () {
    const index = $(this).data('index');
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.splice(index, 1);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    loadTasks($('.filter-btn.active').data('filter'));
  });

  // Filter buttons
  $('.filter-btn').on('click', function () {
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');
    const filter = $(this).data('filter');
    loadTasks(filter);
  });
});
