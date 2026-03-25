import type React from "react";
import { useEffect, useState } from "react";
import { useNavigate, Link } from 'react-router-dom'
import api from '../utils/api.ts'

const Boards: React.FC = () => {
    const navigate = useNavigate()
    const [boards, setBoards] = useState<any[]>([])
    const [filter, setFilter] = useState('all')
    const [sort, setSort] = useState('')
    const [error, useError] = useState('')
    const [loading, ]
    useEffect(() => {
        fetchBoards();
    }, [filter, sort])
    const fetchBoards = async() => {
        try {
            const filterMap: Record<string, string> = {
                all: 'all',
                accessed: 'accessed',
                published: 'is_published'
            };
            const data = await api.getBoards(filterMap[filter], sort || undefined)
            setBoards(data.data || [])
        } catch {err: any}{
            if (error.status == 401) {
                navigate('/auth')
            } else {

            }
        }
    }
    return (
        <>
            <div>
                <div>
                    {boards.map(board) => {
                        const boardId = board.id_board || board.pk_board;
                        return (
                            <div key={boardId} onClick={() => navigate(`/boards/${boardId}`)}>
                                <div>{boards.title}</div>
                                <div>Владелец: {boards.username || 'Neisvestno'}</div>
                                <div>
                                    <span>Kolichestvo likes: {board.total_likes || 0}</span>
                                    <span>Access: {board.username || 'You' ? 'Redactor': 'Just looking'}</span>
                                </div>
                            </div>
                        )
                    }}
                </div>
            </div>
        </>
    )
}
export default Boards