"""
Routes Module
Flask blueprints for API endpoints
"""

from .segment_routes import segment_bp
from .report_routes import report_bp

__all__ = ['segment_bp', 'report_bp']
