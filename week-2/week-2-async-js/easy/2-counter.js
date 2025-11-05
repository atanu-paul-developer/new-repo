let counter = 0;

function call() {
    setTimeout(() => {
        console.log(counter++);
        call();
    }, 1000);
}

call();