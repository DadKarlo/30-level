import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { clearError, selectErrorMsg } from '../../redux/slices/errorSlice'

const Error = () => {
	const errorMsg = useSelector(selectErrorMsg)
	const dispatch = useDispatch()

	useEffect(() => {
		if (errorMsg) {
			toast.info(errorMsg)
			dispatch(clearError())
		}
	}, [errorMsg, dispatch])

	return <ToastContainer position="top-right" autoClose={5000} />
}

export default Error
