
import { useContext, useEffect, useState } from "react";

import {
  CalendarDays,
  ShoppingBag,
  ShoppingCart,
  Users,
  Loader2,
} from "lucide-react";

import CartContext from "../../context/CartContext";
import useAuth from "../../hooks/useAuth";

import { getMyRegistrations } from "../../api/registrationApi";
import { getMyOrders } from "../../api/orderApi";

const ProfileStats = () => {
  const { user } = useAuth();

  const {
    cartCount,
    loading: cartLoading,
  } = useContext(CartContext);

  const userId = user?._id || user?.id;

  const [registrations, setRegistrations] = useState([]);
  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // FETCH PROFILE DATA
  // ==========================================

  useEffect(() => {
    let cancelled = false;

    const fetchProfileStats = async () => {
      setLoading(true);
      setError("");
      setRegistrations([]);
      setOrders([]);

      if (!userId) {
        setLoading(false);
        return;
      }

      try {
        const [registrationResponse, orderResponse] =
          await Promise.all([
            getMyRegistrations(),
            getMyOrders(),
          ]);

        if (cancelled) return;

        if (
          !Array.isArray(registrationResponse.data) ||
          !Array.isArray(orderResponse.data)
        ) {
          throw new Error("Unexpected API response format");
        }

        setRegistrations(registrationResponse.data);
        setOrders(orderResponse.data);

      } catch (err) {
        if (!cancelled) {
          console.error("Profile Stats Error:", err);

          setError(
            "Unable to load profile statistics. Please try again."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchProfileStats();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  // ==========================================
  // PROFILE STATISTICS
  // ==========================================

  const stats = [
    {
      id: 1,
      title: "Events Registered",
      value: registrations.length,
      icon: CalendarDays,
      bg: "bg-blue-100",
      color: "text-blue-600",
      loading: loading,
    },
    {
      id: 2,
      title: "Orders Placed",
      value: orders.length,
      icon: ShoppingBag,
      bg: "bg-green-100",
      color: "text-green-600",
      loading: loading,
    },
    {
      id: 3,
      title: "Cart Items",
      value: cartCount,
      icon: ShoppingCart,
      bg: "bg-yellow-100",
      color: "text-yellow-600",
      loading: cartLoading,
    },
    {
      id: 4,
      title: "Teams Registered",
      value: registrations.filter(
        (registration) => registration.teamName?.trim()
      ).length,
      icon: Users,
      bg: "bg-purple-100",
      color: "text-purple-600",
      loading: loading,
    },
  ];

  // ==========================================
  // RECENT ACTIVITY
  // ==========================================

  const registrationActivities = registrations.map(
    (registration) => ({
      id: `registration-${registration._id}`,
      type: "registration",

      title: `Registered for ${
        registration.eventId?.title || "an event"
      }`,

      description: registration.teamName
        ? `Team: ${registration.teamName}`
        : "Event registration",

      status: registration.registrationStatus,
      date: registration.createdAt,
    })
  );

  const orderActivities = orders.map((order) => ({
    id: `order-${order._id}`,
    type: "order",

    title: "Merchandise order placed",

    description: `Order #${String(order._id || "")
      .slice(-8)
      .toUpperCase()}`,

    status: order.orderStatus || order.status,
    date: order.createdAt,
  }));

  const recentActivities = [
    ...registrationActivities,
    ...orderActivities,
  ]
    .sort(
      (a, b) =>
        (new Date(b.date).getTime() || 0) -
        (new Date(a.date).getTime() || 0)
    )
    .slice(0, 5);

  // ==========================================
  // FORMAT DATE
  // ==========================================

  const formatDate = (date) => {
    if (!date || Number.isNaN(new Date(date).getTime())) {
      return "Date unavailable";
    }

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // ==========================================
  // STATUS COLORS
  // ==========================================

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "approved":
      case "delivered":
      case "completed":
      case "confirmed":
        return "bg-green-100 text-green-700";

      case "rejected":
      case "cancelled":
        return "bg-red-100 text-red-700";

      case "pending":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-blue-100 text-blue-700";
    }
  };

  return (
    <div className="space-y-8">

      {/* Stats Grid */}

      <div className="grid gap-6 sm:grid-cols-2">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.id}
              className="rounded-2xl bg-white p-6 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {stat.title}
                  </p>

                  <div className="mt-2 text-4xl font-bold text-slate-900">
                    {stat.loading ? (
                      <Loader2
                        size={30}
                        className="animate-spin text-slate-400"
                      />
                    ) : error && stat.id !== 3 ? (
                      "—"
                    ) : (
                      stat.value
                    )}
                  </div>
                </div>

                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl ${stat.bg}`}
                >
                  <Icon
                    size={30}
                    className={stat.color}
                  />
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* Welcome Card */}

      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white shadow-lg">

        <h2 className="text-3xl font-bold">
          Welcome Back, {user?.username || "User"} 👋
        </h2>

        <p className="mt-4 max-w-2xl text-indigo-100">
          Manage your profile, keep track of your event
          registrations, view your orders, and stay updated
          with everything happening on CampusFest—all from
          one place.
        </p>

      </div>

      {/* Recent Activity */}

      <div className="rounded-2xl bg-white p-8 shadow-md">

        <h2 className="mb-6 text-2xl font-bold text-slate-900">
          Recent Activity
        </h2>

        {loading ? (

          <div className="flex justify-center py-10">
            <Loader2
              size={36}
              className="animate-spin text-indigo-600"
            />
          </div>

        ) : error ? (

          <div
            role="alert"
            className="rounded-xl bg-red-50 p-4 text-sm text-red-600"
          >
            {error}
          </div>

        ) : recentActivities.length === 0 ? (

          <div className="flex flex-col items-center justify-center py-10">

            <ShoppingBag
              size={50}
              className="text-slate-300"
            />

            <p className="mt-4 text-lg font-medium text-slate-600">
              No recent activity found.
            </p>

            <p className="mt-2 text-center text-sm text-slate-400">
              Your event registrations and orders will
              appear here.
            </p>

          </div>

        ) : (

          <div className="space-y-4">

            {recentActivities.map((activity) => {
              const isRegistration =
                activity.type === "registration";

              const Icon = isRegistration
                ? CalendarDays
                : ShoppingBag;

              return (
                <div
                  key={activity.id}
                  className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-100 p-4 transition hover:bg-slate-50"
                >

                  {/* Activity Icon */}

                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                      isRegistration
                        ? "bg-blue-100 text-blue-600"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    <Icon size={24} />
                  </div>

                  {/* Activity Details */}

                  <div className="min-w-0 flex-1">

                    <h3 className="font-semibold text-slate-900">
                      {activity.title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {activity.description}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {formatDate(activity.date)}
                    </p>

                  </div>

                  {/* Activity Status */}

                  {activity.status && (
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(
                        activity.status
                      )}`}
                    >
                      {activity.status}
                    </span>
                  )}

                </div>
              );
            })}

          </div>

        )}

      </div>

    </div>
  );
};

export default ProfileStats;
