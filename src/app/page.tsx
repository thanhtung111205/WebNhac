import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Chào mừng đến với Trang chủ</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Thẻ mẫu 1 */}
        <Card>
          <CardHeader>
            <CardTitle>Tiêu đề Thẻ 1</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Đây là nội dung cho thẻ thứ nhất.</p>
          </CardContent>
        </Card>

        {/* Thẻ mẫu 2 */}
        <Card>
          <CardHeader>
            <CardTitle>Tiêu đề Thẻ 2</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Đây là nội dung cho thẻ thứ hai.</p>
          </CardContent>
        </Card>

        {/* Thẻ mẫu 3 với một nút */}
        <Card>
          <CardHeader>
            <CardTitle>Tiêu đề Thẻ 3</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">Thẻ này bao gồm một nút bấm.</p>
            <Button>Nhấn vào tôi</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}