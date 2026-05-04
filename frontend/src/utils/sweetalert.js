import Swal from 'sweetalert2';

// Confirmación genérica
export const confirmAction = async (title, text, icon = 'warning') => {
    const result = await Swal.fire({
        title,
        text,
        icon,
        showCancelButton: true,
        confirmButtonColor: '#0A2C3E',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Sí, continuar',
        cancelButtonText: 'Cancelar'
    });
    return result.isConfirmed;
};

// Alerta de éxito
export const showSuccess = (title, text = '', timer = 2000) => {
    Swal.fire({
        icon: 'success',
        title,
        text,
        timer,
        showConfirmButton: false,
        timerProgressBar: true,
        didOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer);
            toast.addEventListener('mouseleave', Swal.resumeTimer);
        }
    });
};

// Alerta de error
export const showError = (title, text = '') => {
    Swal.fire({
        icon: 'error',
        title,
        text,
        confirmButtonColor: '#0A2C3E'
    });
};

// Alerta de información
export const showInfo = (title, text = '') => {
    Swal.fire({
        icon: 'info',
        title,
        text,
        confirmButtonColor: '#0A2C3E'
    });
};

// Alerta de carga
export const showLoading = (title = 'Procesando...') => {
    Swal.fire({
        title,
        allowOutsideClick: false,
        didOpen: () => {
            Swal.showLoading();
        }
    });
};

// Cerrar alerta de carga
export const closeLoading = () => {
    Swal.close();
};
