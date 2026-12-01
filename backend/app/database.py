import os
import pyodbc
from typing import Optional


def get_connection_string() -> str:
    server = os.getenv("DB_SERVER", "sqlserver")
    database = os.getenv("DB_NAME", "AraucaniaAGR_DB")
    user = os.getenv("DB_USER", "sa")
    password = os.getenv("DB_PASSWORD", "PasswordSeguro123!")
    return (
        f"DRIVER={{ODBC Driver 18 for SQL Server}};"
        f"SERVER={server},1433;"
        f"DATABASE={database};"
        f"UID={user};"
        f"PWD={password};"
        f"TrustServerCertificate=yes;"
    )


def get_db_connection() -> Optional[pyodbc.Connection]:
    """Retorna una conexión activa a SQL Server o None si el motor aún está iniciando."""
    try:
        return pyodbc.connect(get_connection_string(), timeout=3)
    except Exception:
        return None
