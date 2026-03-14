interface StudyButtonProps {
  onClick: () => void
}

export default function StudyButton({ onClick }: StudyButtonProps) {
  return (
    <button
      onClick={onClick}
      className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
    >
      ✍️ I Studied Today
    </button>
  )
}
