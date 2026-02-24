import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  InputGroup,
  Button,
  ListGroup,
  Badge,
  Spinner,
  Alert,
} from "react-bootstrap";
import "../App.css";

// Map config 
import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";

function RecenterMap({ coordinates }) {
  const map = useMap();
  map.setView(coordinates, 10);
  return null;
}

export default function Home() {
  const [geo, setGeo] = useState(null);
  const [ip, setIp] = useState("");
  const [history, setHistory] = useState([]);
  const [selected, setSelected] = useState([]);
  const [loadingGeo, setLoadingGeo] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [error, setError] = useState("");

  const accessToken = localStorage.getItem("accessToken");

  const isValidIp = (value) => 
    { if (!value) return false; 
      const ipv4 = /^(25[0-5]|2[0-4]\d|1?\d?\d)(.(25[0-5]|2[0-4]\d|1?\d?\d)){3}$/; 
      const ipv6 = /^(([0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(([0-9A-Fa-f]{1,4}:){1,7}:)|(([0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4})|(([0-9A-Fa-f]{1,4}:){1,5}(:[0-9A-Fa-f]{1,4}){1,2})|(([0-9A-Fa-f]{1,4}:){1,4}(:[0-9A-Fa-f]{1,4}){1,3})|(([0-9A-Fa-f]{1,4}:){1,3}(:[0-9A-Fa-f]{1,4}){1,4})|(([0-9A-Fa-f]{1,4}:){1,2}(:[0-9A-Fa-f]{1,4}){1,5})|([0-9A-Fa-f]{1,4}:)((:[0-9A-Fa-f]{1,4}){1,6})|:((:[0-9A-Fa-f]{1,4}){1,7}|:))$/; 
      return ipv4.test(value.trim()) || ipv6.test(value.trim()); 
    };

  const coordinates = geo?.loc ? geo.loc.split(",").map(Number) : null;

  const fetchGeo = async (customIp = "") => {
    setError("");
    setLoadingGeo(true);
    try {
      const res = await axios.get(
        `http://localhost:8000/api/geo?ip=${customIp}`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );
      setGeo(res.data);
      console.log(res.data, 'www')
      await loadHistory();
    } catch (e) {
      console.error({error: e});
      setError("Failed to fetch geo data. Please try again.");
    } finally {
      setLoadingGeo(false);
    }
  };

  const loadHistory = async () => {
    setLoadingHistory(true);
    try {
      const res = await axios.get(
        "http://localhost:8000/api/history",
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );
      setHistory(res.data);
    } catch {
      setError("Failed to load search history");
    } finally {
      setLoadingHistory(false);
    }
  };

  const deleteHistory = async () => {
    if(selected.length === 0) return;
    setError("");
    try {
      await axios.delete(
        "http://localhost:8000/api/history",
        {
          headers: { Authorization: `Bearer ${accessToken}` },
          data: { ids: selected },
        }
      );
      await loadHistory();
    } catch (e) {
      console.error({error: e.message});
      setError('Failed to delete selected history searches.');
    } 
  };

  useEffect(() => {
    fetchGeo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleSelected = (id, checked) => {
    setSelected((prev) => checked? [...prev, id] : prev.filter((x) => x !== id));
  };

  const isDeleteDisabled = selected.length === 0;

  return (
    <Container className="py-4">
      <Row className="mb-3 align-items-center">
        <Col>
          <h2 className="mb-0">IP Geo Lookup</h2>
        </Col>
      </Row>

      {error && (
        <Row className="mb-3">
          <Col>
            <Alert
              variant="danger"
              dismissible
              onClose={() => setError("")}
              className="mb-0"
            >
              {error}
            </Alert>
          </Col>
        </Row>
      )}

      <Row className="g-3">
        <Col xs={12} lg={7}>
          <Card className="shadow-sm border-1" style={{borderColor: '#eee8ec'}}>
            <Card.Body>
              <Form
                onSubmit={(e) => {
                  e.preventDefault();
                  const trimmedIp = ip.trim();
                  if (trimmedIp === "") {
                    setError("");
                    fetchGeo(); 
                    return;
                  }
                  if (!isValidIp(trimmedIp)) {
                    setGeo(null);
                    setError("Please enter a valid IPv4 or IPv6 address.");
                    return;
                  }
                  setError("");
                  fetchGeo(trimmedIp);
                }}
              >
                <Form.Label className="fw-medium">IP address</Form.Label>
                <InputGroup className="mb-3">
                  <InputGroup.Text id="ip-addon">
                    <i className="bi bi-geo-alt"></i>
                  </InputGroup.Text>
                  <Form.Control
                    placeholder="Enter IP address..."
                    aria-label="IP"
                    aria-describedby="ip-addon"
                    value={ip}
                    onChange={(e) => setIp(e.target.value)}
                  />
                </InputGroup>

                <div className="d-flex gap-2">
                  <Button
                    variant="primary"
                    type="submit"
                    disabled={loadingGeo}
                  >
                    {loadingGeo ? (
                      <>
                        <Spinner
                          as="span"
                          animation="border"
                          size="sm"
                          className="me-2"
                        />
                        Searching...
                      </>
                    ) : (
                      "Search"
                    )}
                  </Button>
                  <Button
                    variant="outline-secondary"
                    onClick={() => {
                      setIp("");
                      setError("");
                      fetchGeo();
                    }}
                    disabled={loadingGeo}
                  >
                    Clear
                  </Button>
                </div>
              </Form>

              <hr className="my-4" />

              <div>
                <div className="d-flex align-items-center mb-2">
                  <h5 className="mb-0">Geo Information</h5>
                  {geo && (
                    <Badge bg="success" className="ms-2">
                      {geo?.ip}
                    </Badge>
                  )}
                </div>

                {!geo && !loadingGeo && (
                  <div className="text-muted" style={{ fontSize: 14 }}>
                    No result yet. Try searching for an IP.
                  </div>
                )}

                {loadingGeo && (
                  <div className="d-flex align-items-center text-muted">
                    <Spinner animation="border" size="sm" className="me-2" />
                    Loading geo data...
                  </div>
                )}

                {geo && !loadingGeo && (
                  <Card className="border-0 bg-light">
                    <Card.Body className="py-3">
                      <Row>
                        <Col sm={6} className="mb-2">
                          <div className="text-muted small">City</div>
                          <div className="fw-semibold">{geo.city || "-"}</div>
                        </Col>
                        <Col sm={6} className="mb-2">
                          <div className="text-muted small">Region</div>
                          <div className="fw-semibold">{geo.region || "-"}</div>
                        </Col>
                        <Col sm={6} className="mb-2">
                          <div className="text-muted small">Country</div>
                          <div className="fw-semibold">{geo.country || "-"}</div>
                        </Col>
                        <Col sm={6} className="mb-2">
                          <div className="text-muted small">Location</div>
                          <div className="fw-semibold">{geo.loc || "-"}</div>
                        </Col>
                      </Row>
                    </Card.Body>
                  </Card>
                )}

                {coordinates && (
                  <div className="mt-4">
                    <h6 className="mb-2">Location Map</h6>
                    <div style={{ height: "300px", width: "100%" }}>
                      <MapContainer
                        zoom={10}
                        scrollWheelZoom={false}
                        style={{ height: "100%", width: "100%", borderRadius: "8px" }}
                      >
                        <TileLayer
                          attribution='&copy; OpenStreetMap contributors'
                          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        {coordinates && (
                          <Marker position={coordinates}>
                            <Popup>
                              {geo.city}, {geo.region}, {geo.country}
                              <br />
                              IP: {geo.ip}
                            </Popup>
                          </Marker>
                        )}
                        {coordinates && <RecenterMap coordinates={coordinates} />}
                      </MapContainer>
                    </div>
                  </div>
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} lg={5}>
          <Card className="shadow-sm border-1 h-100" style={{borderColor: '#eee8ec'}}>
            <Card.Body className="d-flex flex-column">
              <div className="d-flex align-items-center justify-content-between mb-2">
                <h5 className="mb-0">Search History</h5>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={deleteHistory}
                  disabled={isDeleteDisabled}
                >
                  Delete Selected
                </Button>
              </div>

              {loadingHistory ? (
                <div className="text-muted d-flex align-items-center">
                  <Spinner animation="border" size="sm" className="me-2" />
                  Loading history...
                </div>
              ) : history.length === 0 ? (
                <div className="text-muted">No history yet.</div>
              ) : (
                <ListGroup variant="flush" className="flex-grow-1">
                  {history.map((h) => (
                    <ListGroup.Item
                      key={h.id}
                      className="d-flex align-items-center justify-content-between"
                    >
                      <div className="d-flex align-items-center">
                        <Form.Check
                          className="me-2"
                          type="checkbox"
                          onChange={(e) => toggleSelected(h.id, e.target.checked)}
                          checked={selected.includes(h.id)}
                        />
                        <Button
                          variant="link"
                          style={{color: '#87878c'}}
                          className="p-0 text-decoration-none"
                          onClick={() => {
                            // console.log("Clicked history IP:", h.ip);
                            fetchGeo(h?.ip);
                          }}
                        >
                          {h.ip}
                        </Button>
                      </div>
                      <Badge bg="light" text="dark">
                        #{h.id}
                      </Badge>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}