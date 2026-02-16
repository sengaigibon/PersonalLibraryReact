const serverUrl = 'http://127.0.0.1:8000';

export function fetchBooksByPage(page: number) {
    return fetch(serverUrl + '/api/books?page=' + page)
        .then((response) => {
            if (response.ok && response.status === 200) {
                return response.json();
            }
            throw new Error('Failed to fetch');
        })
}