from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Boolean, Text
from sqlalchemy.orm import relationship
from .database import Base
import datetime

class Narrative(Base):
    __tablename__ = "narratives"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    description = Column(Text)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    risk_score = Column(Float, default=0.0) # 0 to 100
    status = Column(String, default="active") # active, archived
    
    posts = relationship("Post", back_populates="narrative")
    alerts = relationship("Alert", back_populates="narrative")

class Post(Base):
    __tablename__ = "posts"

    id = Column(Integer, primary_key=True, index=True)
    narrative_id = Column(Integer, ForeignKey("narratives.id"))
    content = Column(Text)
    author = Column(String)
    timestamp = Column(DateTime)
    platform = Column(String, default="twitter")
    
    # ML Analysis Results
    is_fake = Column(Boolean, default=False)
    fake_probability = Column(Float, default=0.0)
    is_bot = Column(Boolean, default=False)
    bot_probability = Column(Float, default=0.0)
    
    narrative = relationship("Narrative", back_populates="posts")

class Alert(Base):
    __tablename__ = "alerts"

    id = Column(Integer, primary_key=True, index=True)
    narrative_id = Column(Integer, ForeignKey("narratives.id"))
    type = Column(String) # bot_surge, fake_news_spike, etc.
    message = Column(String)
    severity = Column(String) # low, medium, high, critical
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    is_read = Column(Boolean, default=False)

    narrative = relationship("Narrative", back_populates="alerts")
