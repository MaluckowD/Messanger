export const ActiveChats = () => {
  return (
    <div className="sidebar-section">
      <div className="section-header">
        <h3>АКТИВНЫЕ ЧАТЫ</h3>
        <button className="btn btn-secondary btn-small">
          <i className="fas fa-sync-alt"></i>
        </button>
      </div>
      <div className="section-content">
        <div className="chat-list">
          <div className="empty-state">
            <div className="empty-state-icon">
              <i className="fas fa-comment-slash"></i>
            </div>
            <div className="empty-state-title">Нет активных чатов</div>
            <div className="empty-state-description">
              Создайте новый чат или дождитесь приглашения
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
