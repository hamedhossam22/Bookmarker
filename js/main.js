var form = document.getElementById('bookmarkForm');
var nameInput = document.getElementById('siteName');
var urlInput = document.getElementById('siteUrl');
var errorMsg = document.getElementById('errorMsg');
var tableBody = document.querySelector('#bookmarksTable tbody');

let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];

function validateInputs() {
    var nameRegex = /^[A-Za-z0-9\s]{3,}$/;
    var urlRegex = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+\.[a-z]{2,}(\S*)?$/;

    var name = nameInput.value.trim();
    var url = urlInput.value.trim();

    var isNameValid = nameRegex.test(name);
    var isUrlValid = urlRegex.test(url);

    if (isNameValid) {
        nameInput.classList.add('is-valid');
        nameInput.classList.remove('is-invalid');
    } else {
        nameInput.classList.add('is-invalid');
        nameInput.classList.remove('is-valid');
    }

    if (isUrlValid) {
        urlInput.classList.add('is-valid');
        urlInput.classList.remove('is-invalid');
    } else {
        urlInput.classList.add('is-invalid');
        urlInput.classList.remove('is-valid');
    }

    return isNameValid && isUrlValid;
}

function render() {
    tableBody.innerHTML = '';
    if (bookmarks.length === 0) return;

    bookmarks.forEach((bookmark, index) => {
        var tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${bookmark.name}</td>
            <td><a href="${bookmark.url}" target="_blank"><button class="btn-visit">Visit</button></a></td>
            <td><button class="btn-delete" data-index="${index}">Delete</button></td>
        `;
        tableBody.appendChild(tr);
    });

    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', e => {
            var index = e.target.getAttribute('data-index');
            deleteBookmark(index);
        });
    });
}

form.addEventListener('submit', e => {
    e.preventDefault();

    if (!validateInputs()) {
        errorMsg.textContent = 'Please enter a valid name and URL.';
        errorMsg.style.display = 'block';
        return;
    }

    var name = nameInput.value.trim();
    var url = urlInput.value.trim();

    if (!/^https?:\/\//i.test(url)) {
        url = 'https://' + url;
    }

    if (bookmarks.some(b => b.url === url)) {
        errorMsg.textContent = 'This bookmark already exists!';
        errorMsg.style.display = 'block';
        return;
    }

    bookmarks.push({ name, url });
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    render();

    nameInput.value = '';
    urlInput.value = '';
    nameInput.classList.remove('is-valid');
    urlInput.classList.remove('is-valid');
    errorMsg.style.display = 'none';
});

function deleteBookmark(index) {
    bookmarks.splice(index, 1);
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    render();
}

nameInput.addEventListener('input', validateInputs);
urlInput.addEventListener('input', validateInputs);

render();
